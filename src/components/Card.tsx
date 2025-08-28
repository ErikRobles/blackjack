import { rankToLabel } from '@/lib/format';
import type { Card as TCard } from '@/game/types';

/**
 * Card renders face-up or face-down. When faceDown && peekReveal is true,
 * we render a CSS 3D flip that temporarily shows the face, then flips back.
 */
export function Card({
  card,
  faceDown,
  peekReveal,
}: {
  card: TCard;
  faceDown?: boolean;
  peekReveal?: boolean;
}) {
  const label = rankToLabel(card.rank);
  const isRed = card.suit === '♥' || card.suit === '♦';

  if (faceDown) {
    return (
      <div className="flip-scene animate-deal" aria-label="Face down card">
        <div className={`flip-card ${peekReveal ? 'is-peeking' : ''}`}>
          {/* FRONT (face-up) */}
          <div className="flip-face">
            <div className="w-14 h-20 rounded-xl shadow-md border border-neutral-200 bg-white text-center flex flex-col items-center justify-between p-1">
              <span className={`text-xs font-bold ${isRed ? 'text-red-600' : 'text-gray-900'}`}>
                {label}
              </span>
              <span className={`text-lg ${isRed ? 'text-red-600' : 'text-gray-900'}`}>
                {card.suit}
              </span>
              <span className={`text-xs font-bold ${isRed ? 'text-red-600' : 'text-gray-900'}`}>
                {label}
              </span>
            </div>
          </div>
          {/* BACK (face-down) */}
          <div className="flip-face flip-back">
            <div className="w-14 h-20 rounded-xl shadow-md card-3d bg-indigo-700 card-back border-white border-4" />
          </div>
        </div>
      </div>
    );
  }

  // Always face-up when not faceDown
  return (
    <div
      className="w-14 h-20 rounded-xl shadow-md border border-neutral-200 bg-white text-center flex flex-col items-center justify-between p-1 animate-deal"
      aria-label={`${label}${card.suit}`}
    >
      <span className={`text-xs font-bold ${isRed ? 'text-red-600' : 'text-gray-900'}`}>
        {label}
      </span>
      <span className={`text-lg ${isRed ? 'text-red-600' : 'text-gray-900'}`}>{card.suit}</span>
      <span className={`text-xs font-bold ${isRed ? 'text-red-600' : 'text-gray-900'}`}>
        {label}
      </span>
    </div>
  );
}
