export function shouldDealerHit(
    state: { total: number; isSoft: boolean },
    opts: { randomizeSoft17: boolean; soft17HitProbability: number }
): boolean {
    const { total, isSoft } = state;
    if (total <= 16) return true;
    if (total >= 18) return false;
    // total === 17
    if (isSoft && opts.randomizeSoft17) {
        return Math.random() < opts.soft17HitProbability;
    }
    return false; // stand on hard 17 or when not randomizing
}