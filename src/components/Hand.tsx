import type { Card as TCard } from '@/game/types';
import { Card } from '@/components/Card';

export function Hand({
  cards,
  hiddenIndex,
  revealDownCard,
  owner,
}: {
  cards: TCard[];
  hiddenIndex?: number;
  revealDownCard?: boolean; // when true, flip the hidden card to face-up temporarily
  owner: 'player' | 'dealer';
}) {
  return (
    <div className="flex gap-2 items-center perspective" aria-label={`${owner} hand`}>
      {cards.map((c, i) => {
        const isHidden = hiddenIndex === i;
        const peekReveal = revealDownCard && isHidden;
        return <Card key={c.id} card={c} faceDown={isHidden} peekReveal={peekReveal} />;
      })}
    </div>
  );
}
