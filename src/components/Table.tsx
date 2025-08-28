import { Hand } from '@/components/Hand';
import { StatusBanner } from '@/components/StatusBanner';
import { DeckStack } from '@/components/DeckStack';
import { useGame } from '@/game/GameContext';
import { Controls } from '@/components/Controls';

export function Table() {
  const {
    phase,
    status,
    playerHand,
    dealerHand,
    playerHiddenIndex,
    dealerHiddenIndex,
    isPeeking,
    playerTotal,
    dealerVisibleTotal,
    dealerTotal,
    deckRemaining,
  } = useGame();

  const showDealerTotal = phase !== 'playerTurn';

  return (
    <div className="mx-auto max-w-5xl p-4">
      <header className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Twenty‑One</h1>
        <DeckStack remaining={deckRemaining} />
      </header>

      <StatusBanner text={status} emphasize={phase === 'roundEnd'} />

      <div className="grid grid-rows-2 gap-6 mt-6">
        <section aria-label="Dealer" className="bg-emerald-800/40 rounded-xl p-4 shadow">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-semibold">Dealer</h2>
            <div aria-live="polite" className="text-lg font-bold">
              Total: {showDealerTotal ? dealerTotal : `(${dealerVisibleTotal} + ?)`}
            </div>
          </div>
          <Hand owner="dealer" cards={dealerHand} hiddenIndex={dealerHiddenIndex ?? undefined} />
        </section>

        <section aria-label="Player" className="bg-emerald-800/40 rounded-xl p-4 shadow">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-semibold">Player</h2>
            <div aria-live="polite" className="text-lg font-bold">
              Total: {playerTotal}
            </div>
          </div>
          <Hand
            owner="player"
            cards={playerHand}
            hiddenIndex={playerHiddenIndex ?? undefined}
            revealDownCard={isPeeking}
          />
        </section>
      </div>

      <Controls className="mt-6" />
    </div>
  );
}
