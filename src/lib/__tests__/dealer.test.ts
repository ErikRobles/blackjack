import { describe, expect, it, vi } from 'vitest';
import { shouldDealerHit } from '@/lib/dealer';


describe('shouldDealerHit', () => {
    it('hits under 17, stands over 17', () => {
        expect(shouldDealerHit({ total: 16, isSoft: false }, { randomizeSoft17: false, soft17HitProbability: 0.5 })).toBe(true);
        expect(shouldDealerHit({ total: 18, isSoft: false }, { randomizeSoft17: false, soft17HitProbability: 0.5 })).toBe(false);
    });
    it('stands on hard 17', () => {
        expect(shouldDealerHit({ total: 17, isSoft: false }, { randomizeSoft17: true, soft17HitProbability: 1 })).toBe(false);
    });
    it('soft 17 randomization', () => {
        vi.spyOn(Math, 'random').mockReturnValue(0.3);
        expect(shouldDealerHit({ total: 17, isSoft: true }, { randomizeSoft17: true, soft17HitProbability: 0.5 })).toBe(true);
        ; (Math.random as unknown as { mockRestore: () => void }).mockRestore();
    });
});