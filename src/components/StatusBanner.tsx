import React, { useEffect, useState } from 'react';

export function StatusBanner({ text, emphasize = false }: { text: string; emphasize?: boolean }) {
  const [pulsing, setPulsing] = useState(false);

  // When emphasize toggles on (e.g., roundEnd), pulse for a short period, then settle
  useEffect(() => {
    if (!emphasize) return;
    setPulsing(true);
    const t = setTimeout(() => setPulsing(false), 2600);
    return () => clearTimeout(t);
  }, [text, emphasize]);

  return (
    <div
      role="status"
      aria-live="polite"
      className={
        'rounded-lg backdrop-blur px-3 py-2 text-sm font-medium border ' +
        (emphasize
          ? `bg-black/30 border-yellow-300/30 ${pulsing ? 'animate-pulse ring-2 ring-yellow-300/40' : ''}`
          : 'bg-black/20 border-white/10')
      }
    >
      {text}
    </div>
  );
}
