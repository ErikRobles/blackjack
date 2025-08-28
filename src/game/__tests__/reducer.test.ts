import { describe, expect, it } from 'vitest';
import { reducer, initialState } from '@/game/reducer';

describe('reducer', () => {
    it('BEGIN_ROUND transitions to dealing', () => {
        const s = reducer(initialState, { type: 'BEGIN_ROUND' });
        expect(s.phase).toBe('dealing');
    });

    it('DEAL_INITIAL -> playerTurn unless natural 21', () => {
        const dummyCard = initialState.deck[0];
        const s = reducer(
            { ...initialState, phase: 'dealing' },
            {
                type: 'DEAL_INITIAL',
                payload: {
                    playerDown: dummyCard,
                    dealerDown: dummyCard,
                    playerUp: dummyCard,
                    dealerUp: dummyCard,
                    deck: initialState.deck,
                    deckIndex: initialState.deckIndex,
                },
            }
        );
        expect(['playerTurn', 'roundEnd']).toContain(s.phase);
    });
});
