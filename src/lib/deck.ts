import type { Card, Rank, Suit } from '@/game/types';


const SUITS: Suit[] = ['♠', '♥', '♦', '♣'];
const RANKS: Rank[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];


export function buildDeck(): Card[] {
    const deck: Card[] = [];
    for (const suit of SUITS) {
        for (const rank of RANKS) {
            deck.push({ suit, rank, id: `${suit}-${rank}-${cryptoRandomId()}` });
        }
    }
    return deck;
}


export function shuffle(deck: Card[]): Card[] {
    const a = deck.slice();
    for (let i = a.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}


export type DrawResult = { card: Card; deckIndex: number; deck: Card[]; shuffled: boolean };


export function draw(deck: Card[], deckIndex: number): DrawResult {
    // If exhausted, reshuffle a fresh deck
    if (deckIndex >= deck.length) {
        const fresh = shuffle(buildDeck());
        return { card: fresh[0], deckIndex: 1, deck: fresh, shuffled: true };
    }
    return { card: deck[deckIndex], deckIndex: deckIndex + 1, deck, shuffled: false };
}


function cryptoRandomId(): string {
    // Small, deterministic-free unique id per card instance (not security-sensitive)
    const arr = new Uint32Array(2);
    if (typeof crypto !== 'undefined' && 'getRandomValues' in crypto) {
        crypto.getRandomValues(arr);
    } else {
        arr[0] = Math.floor(Math.random() * 2 ** 32);
        arr[1] = Math.floor(Math.random() * 2 ** 32);
    }
    return `${arr[0].toString(16)}${arr[1].toString(16)}`;
}