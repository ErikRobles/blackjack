import type { Action, GameState } from '@/game/types';
import type { DrawResult } from '@/lib/deck';
import type { Card } from '@/game/types';
import { buildDeck, draw, shuffle } from '@/lib/deck';
import { getBestTotal, isBust } from '@/lib/scoring';

export const initialState: GameState = {
    phase: 'idle',
    deck: shuffle(buildDeck()),
    deckIndex: 0,
    playerHand: [],
    dealerHand: [],
    playerHiddenIndex: null,
    dealerHiddenIndex: null,
    isPeeking: false,
    status: 'Ready',
    result: null
};

export function reducer(state: GameState, action: Action): GameState {
    switch (action.type) {
        case 'RESET_GAME': {
            return {
                ...initialState,
                deck: shuffle(buildDeck()),
                status: action.payload?.status ?? 'Ready'
            };
        }
        case 'BEGIN_ROUND': {
            return {
                ...state,
                phase: 'dealing',
                playerHand: [],
                dealerHand: [],
                playerHiddenIndex: null,
                dealerHiddenIndex: null,
                result: null,
                status: 'Dealing…'
            };
        }
        case 'DEAL_INITIAL': {
            const { playerDown, dealerDown, playerUp, dealerUp, deck, deckIndex } = action.payload;
            const playerHand = [playerDown, playerUp];
            const dealerHand = [dealerDown, dealerUp];
            const playerHiddenIndex = 0;
            const dealerHiddenIndex = 0;

            const p = getBestTotal(playerHand);
            const d = getBestTotal(dealerHand);

            const playerNat = p.total === 21;
            const dealerNat = d.total === 21;
            if (playerNat || dealerNat) {
                const result = playerNat && dealerNat ? 'push' : playerNat ? 'player' : 'dealer';
                return {
                    ...state,
                    phase: 'roundEnd',
                    deck,
                    deckIndex,
                    playerHand,
                    dealerHand,
                    playerHiddenIndex,
                    dealerHiddenIndex,
                    status: playerNat && dealerNat ? 'Push' : result === 'player' ? 'Player has 21!' : 'Dealer has 21!',
                    result
                };
            }

            return {
                ...state,
                phase: 'playerTurn',
                deck,
                deckIndex,
                playerHand,
                dealerHand,
                playerHiddenIndex,
                dealerHiddenIndex,
                status: "Player's turn"
            };
        }

        case 'PLAYER_HIT': {
            const playerHand = [...state.playerHand, action.payload.card];
            const p = getBestTotal(playerHand);
            if (isBust(p.total)) {
                return {
                    ...state,
                    deck: action.payload.deck,
                    deckIndex: action.payload.deckIndex,
                    playerHand,
                    phase: 'roundEnd',
                    result: 'dealer',
                    status: 'Player busts – Dealer wins'
                };
            }
            return {
                ...state,
                deck: action.payload.deck,
                deckIndex: action.payload.deckIndex,
                playerHand,
                status: "Player's turn"
            };
        }

        case 'PLAYER_STAY': {
            return { ...state, phase: 'dealerTurn', status: "Dealer's turn" };
        }
        case 'DEALER_HIT': {
            const dealerHand = [...state.dealerHand, action.payload.card];
            const d = getBestTotal(dealerHand);
            if (isBust(d.total)) {
                return {
                    ...state,
                    deck: action.payload.deck,
                    deckIndex: action.payload.deckIndex,
                    dealerHand,
                    phase: 'roundEnd',
                    result: 'player',
                    status: 'Dealer busts – Player wins'
                };
            }
            return {
                ...state,
                deck: action.payload.deck,
                deckIndex: action.payload.deckIndex,
                dealerHand,
                status: "Dealer's turn"
            };
        }

        case 'DEALER_STAND': {
            const p = getBestTotal(state.playerHand);
            const d = getBestTotal(state.dealerHand);
            let result: GameState['result'] = null;
            if (p.total === d.total) result = 'push';
            else result = p.total > d.total ? 'player' : 'dealer';
            return { ...state, phase: 'roundEnd', result, status: result === 'push' ? 'Push' : result === 'player' ? 'Player wins' : 'Dealer wins' };
        }
        case 'SET_STATUS': {
            return { ...state, status: action.payload.status };
        }
        case 'PEEK_START': {
            return { ...state, isPeeking: true };
        }
        case 'PEEK_END': {
            return { ...state, isPeeking: false };
        }
        default:
            return state;
    }
}
export function drawOne(state: GameState): { next: GameState; card: Card; shuffled: boolean } {
    const res: DrawResult = draw(state.deck, state.deckIndex);
    return { next: { ...state, deck: res.deck, deckIndex: res.deckIndex }, card: res.card, shuffled: res.shuffled };
}
