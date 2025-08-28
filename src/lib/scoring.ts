import type { Card } from '@/game/types';


export function cardValue(rank: number): number {
    if (rank >= 10) return 10; // 10/J/Q/K
    if (rank === 1) return 11; // Ace starts as 11; adjust below
    return rank;
}


export function getBestTotal(cards: Card[]): { total: number; isSoft: boolean } {
    let total = 0;
    let aceCount = 0;
    for (const c of cards) {
        if (c.rank === 1) aceCount += 1;
        total += cardValue(c.rank);
    }
    let isSoft = false;
    while (total > 21 && aceCount > 0) {
        total -= 10; // convert one Ace 11 -> 1
        aceCount -= 1;
    }
    // Soft means at least one Ace still counted as 11 and total <= 21
    isSoft = cards.some((c) => c.rank === 1) && total <= 21 && cards.reduce((acc, c) => acc + (c.rank === 1 ? 1 : 0), 0) > 0 &&
        ((): boolean => {
            let t = 0; let a = 0;
            for (const c of cards) { if (c.rank === 1) a += 1; t += cardValue(c.rank); }
            while (t > 21 && a > 0) { t -= 10; a -= 1; }
            // if at least one Ace still counts as 11, then t == total and a >= 1 before adjustment end
            return a > 0;
        })();
    return { total, isSoft };
}


export function isBust(total: number): boolean {
    return total > 21;
}