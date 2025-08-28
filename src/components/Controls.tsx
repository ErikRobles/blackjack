import React, { useEffect, useRef } from 'react';
import { useGame } from '@/game/GameContext';
import clsx from 'clsx';

export function Controls({ className }: { className?: string }) {
  const { phase, beginRound, playerHit, playerStay, peekPlayerDown, resetGame, isPeeking } =
    useGame();

  // Begin should ONLY be available in idle; after a round ends, we want Start Over to be primary
  const canBegin = phase === 'idle';
  const canAct = phase === 'playerTurn' && !isPeeking;

  // Autofocus Start Over when the round ends (a11y: reduce extra keypresses)
  const startOverRef = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (phase === 'roundEnd') startOverRef.current?.focus();
  }, [phase]);

  return (
    <div className={clsx('flex gap-3 flex-wrap', className)}>
      <Button onClick={beginRound} disabled={!canBegin} ariaLabel="Begin round">
        Begin Round
      </Button>
      <Button onClick={playerHit} disabled={!canAct} ariaLabel="Hit">
        Hit
      </Button>
      <Button onClick={playerStay} disabled={!canAct} ariaLabel="Stay">
        Stay
      </Button>
      <Button onClick={peekPlayerDown} disabled={!canAct} ariaLabel="Peek face-down card value">
        Peek
      </Button>
      <Button
        ref={startOverRef}
        onClick={resetGame}
        disabled={phase !== 'roundEnd'}
        ariaLabel="Start Over"
      >
        Start Over
      </Button>
    </div>
  );
}

type ButtonProps = {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, onClick, disabled, ariaLabel, className }, ref) => (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-disabled={disabled}
      disabled={disabled}
      aria-label={ariaLabel}
      className={clsx(
        'rounded-xl px-4 py-2 font-semibold shadow bg-indigo-500 hover:opacity-90 disabled:opacity-40 focus:outline-none focus:ring focus:ring-white/40',
        className,
      )}
    >
      {children}
    </button>
  ),
);
Button.displayName = 'Button';
