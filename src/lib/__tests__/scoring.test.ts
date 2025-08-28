import { describe, expect, it } from 'vitest';
import type { Card } from '@/game/types';
import { getBestTotal } from '@/lib/scoring';


function C(rank: number): Card { return { rank: rank as Card['rank'], suit: '♠', id: String(rank) }; }


describe('getBestTotal', () => {
    it('A + K = 21', () => {
        const r = getBestTotal([C(1), C(13)]);
        expect(r.total).toBe(21);
    });
    it('A + A + 9 = 21 (soft -> hard)', () => {
        const r = getBestTotal([C(1), C(1), C(9)]);
        expect(r.total).toBe(21);
    });
    it('A + 9 + 9 = 19', () => {
        const r = getBestTotal([C(1), C(9), C(9)]);
        expect(r.total).toBe(19);
    });
    it('J/Q/K count as 10', () => {
        const r = getBestTotal([C(11), C(12)]);
        expect(r.total).toBe(20);
    });
});