import type { Rank } from '@/game/types';


export function rankToLabel(rank: Rank): string {
    if (rank === 1) return 'A';
    if (rank === 11) return 'J';
    if (rank === 12) return 'Q';
    if (rank === 13) return 'K';
    return String(rank);
}