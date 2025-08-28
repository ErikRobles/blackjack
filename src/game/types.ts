export type Suit = '♠' | '♥' | '♦' | '♣';
export type Rank = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13; // A..K
export type Card = { suit: Suit; rank: Rank; id: string };


export type Phase = 'idle' | 'dealing' | 'playerTurn' | 'dealerTurn' | 'roundEnd';
export type Result = 'player' | 'dealer' | 'push' | null;


export type GameState = {
    phase: Phase;
    deck: Card[];
    deckIndex: number; // next card to draw
    playerHand: Card[];
    dealerHand: Card[];
    playerHiddenIndex: number | null; // index in playerHand (defaults 0)
    dealerHiddenIndex: number | null; // index in dealerHand (defaults 0)
    isPeeking: boolean;
    status: string;
    result: Result;
};


export type Action =
    | { type: 'RESET_GAME'; payload?: { status?: string } }
    | { type: 'BEGIN_ROUND' }
    | {
        type: 'DEAL_INITIAL';
        payload: {
            playerDown: Card;
            dealerDown: Card;
            playerUp: Card;
            dealerUp: Card;
            deck: Card[];
            deckIndex: number;
        };
    }
    | {
        type: 'PLAYER_HIT';
        payload: { card: Card; deck: Card[]; deckIndex: number };
    }
    | { type: 'PLAYER_STAY' }
    | {
        type: 'DEALER_HIT';
        payload: { card: Card; deck: Card[]; deckIndex: number };
    }
    | { type: 'DEALER_STAND' }
    | { type: 'SET_STATUS'; payload: { status: string } }
    | { type: 'PEEK_START' }
    | { type: 'PEEK_END' };
