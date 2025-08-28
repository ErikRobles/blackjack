export function DeckStack({ remaining }: { remaining: number }) {
  const stackSize = Math.min(4, Math.ceil(remaining / 13));
  return (
    <div className="relative w-10 h-14 mb-4" aria-label={`Deck: ${remaining} cards remaining`}>
      {Array.from({ length: stackSize }).map((_, i) => (
        <div
          // eslint-disable-next-line react/no-array-index-key
          key={i}
          className="absolute inset-0 bg-indigo-700 card-back border-white border-4 rounded-xl shadow"
          style={{ transform: `translate(${i * 3}px, ${-i * 3}px)` }}
        />
      ))}
      <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-xs font-semibold">
        {remaining}
      </span>
    </div>
  );
}
