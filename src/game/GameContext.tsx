import React, { createContext, useContext, useEffect, useMemo, useReducer, useRef } from 'react';
import type { GameState } from '@/game/types';
import { initialState, reducer, drawOne } from '@/game/reducer';
import { getBestTotal } from '@/lib/scoring';
import { shouldDealerHit } from '@/lib/dealer';
import { PEEK_DURATION_MS, RANDOMIZE_SOFT_17, SOFT_17_HIT_PROBABILITY } from '@/game/config';

interface GameContextValue extends GameState {
  beginRound: () => void;
  playerHit: () => void;
  playerStay: () => void;
  peekPlayerDown: () => void;
  resetGame: () => void;
  deckRemaining: number;
  playerTotal: number;
  dealerTotal: number;
  dealerVisibleTotal: number;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const deckRemaining = state.deck.length - state.deckIndex;
  const playerTotal = useMemo(() => getBestTotal(state.playerHand).total, [state.playerHand]);
  const dealerTotal = useMemo(() => getBestTotal(state.dealerHand).total, [state.dealerHand]);
  const dealerVisibleTotal = useMemo(() => {
    if (state.dealerHiddenIndex == null) return dealerTotal;
    const visible = state.dealerHand.filter((_, i) => i !== state.dealerHiddenIndex);
    return getBestTotal(visible).total;
  }, [state.dealerHand, state.dealerHiddenIndex, dealerTotal]);

  function doBriefShuffleStatus() {
    dispatch({ type: 'SET_STATUS', payload: { status: 'Shuffling…' } });
  }

  function beginRound() {
    if (state.phase !== 'idle' && state.phase !== 'roundEnd') return;
    dispatch({ type: 'BEGIN_ROUND' });

    // Deal: playerDown, dealerDown, playerUp, dealerUp
    let s: GameState = { ...state, phase: 'dealing' };
    const p1 = drawOne(s);
    if (p1.shuffled) doBriefShuffleStatus();
    s = p1.next;
    const playerDown = p1.card;

    const d1 = drawOne(s);
    if (d1.shuffled) doBriefShuffleStatus();
    s = d1.next;
    const dealerDown = d1.card;

    const p2 = drawOne(s);
    if (p2.shuffled) doBriefShuffleStatus();
    s = p2.next;
    const playerUp = p2.card;

    const d2 = drawOne(s);
    if (d2.shuffled) doBriefShuffleStatus();
    s = d2.next;
    const dealerUp = d2.card;

    dispatch({
      type: 'DEAL_INITIAL',
      payload: {
        playerDown,
        dealerDown,
        playerUp,
        dealerUp,
        deck: s.deck,
        deckIndex: s.deckIndex,
      },
    });
  }

  function playerHit() {
    if (stateRef.current.phase !== 'playerTurn') return;
    const res = drawOne(stateRef.current);
    if (res.shuffled) doBriefShuffleStatus();
    dispatch({
      type: 'PLAYER_HIT',
      payload: { card: res.card, deck: res.next.deck, deckIndex: res.next.deckIndex },
    });
  }

  function playerStay() {
    if (stateRef.current.phase !== 'playerTurn') return;
    dispatch({ type: 'PLAYER_STAY' });
    setTimeout(dealerTick, 150);
  }

  function dealerTick() {
    const current = stateRef.current;
    if (current.phase !== 'dealerTurn') return; // round may have ended

    const { total, isSoft } = getBestTotal(current.dealerHand);
    const hit = shouldDealerHit(
      { total, isSoft },
      {
        randomizeSoft17: RANDOMIZE_SOFT_17,
        soft17HitProbability: SOFT_17_HIT_PROBABILITY,
      },
    );

    if (!hit) {
      dispatch({ type: 'DEALER_STAND' });
      return;
    }

    const res = drawOne(current);
    if (res.shuffled) doBriefShuffleStatus();
    dispatch({
      type: 'DEALER_HIT',
      payload: { card: res.card, deck: res.next.deck, deckIndex: res.next.deckIndex },
    });

    setTimeout(dealerTick, 200);
  }

  function peekPlayerDown() {
    if (stateRef.current.phase !== 'playerTurn') return;
    dispatch({ type: 'PEEK_START' });
    setTimeout(() => dispatch({ type: 'PEEK_END' }), PEEK_DURATION_MS);
  }

  function resetGame() {
    dispatch({ type: 'RESET_GAME', payload: { status: 'Ready' } });
  }

  const value = useMemo(
    () => ({
      ...state,
      beginRound,
      playerHit,
      playerStay,
      peekPlayerDown,
      resetGame,
      deckRemaining,
      playerTotal,
      dealerTotal,
      dealerVisibleTotal,
    }),
    [state, deckRemaining, playerTotal, dealerTotal, dealerVisibleTotal],
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
