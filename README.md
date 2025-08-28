# React + Tailwind “21” (Blackjack-style)

- **Initial deal**: Each gets 2, first is face‑down
- **Player**: Hit / Stay / Peek (value only; 1200ms)
- **Dealer**: Autoplays; stands on 17 (soft‑17 probabilistic hit if enabled)
- **End**: Higher ≤21 wins; bust loses; tie → Push; natural 21 triggers immediate result

## ⚙️ Config Constants (`src/game/config.ts`)

```ts
export const PEEK_DURATION_MS = 1200;
export const RANDOMIZE_SOFT_17 = true;
export const SOFT_17_HIT_PROBABILITY = 0.5;
```

## 🧪 Tests

- `lib/scoring.test.ts`: Multiple Aces handling, face cards
- `lib/dealer.test.ts`: Strategy + soft-17 randomization (mocked RNG)
- `game/reducer.test.ts`: Transitions, natural 21 short-circuit
- `components/app.test.tsx`: Button gating + Peek 1200ms behaviour

## 🧭 Accessibility

- `aria-live="polite"` for status
- `aria-disabled` + `disabled` on buttons, visible focus rings
- Semantic roles on status, labelled sections for Player/Dealer

## 🎨 Styling

- Felt table via CSS radial pattern
- Cards: Tailwind rounded, border, shadows; red suits (♥ ♦) in red; black suits (♠ ♣) in gray/black
- Face-down: solid indigo card back with white inner border
- Deck stack: small corner visualization with remaining count

## 🧰 Linting & Formatting

- ESLint (TS Recommended), Prettier for code style
- `npm run lint` / `npm run format`

## 📁 Paths & Strict TS

- TS `paths` alias `@/*` → `src/*`
- `"strict": true` and **no `any`** rule enforced

## 🗺️ File Map (core)

```
src/
App.tsx
main.tsx
index.css
components/
Card.tsx
Controls.tsx
DeckStack.tsx
Hand.tsx
StatusBanner.tsx
Table.tsx
game/
GameContext.tsx
reducer.ts
types.ts
config.ts
lib/
dealer.ts
deck.ts
format.ts
scoring.ts
__tests__/
setupTests.ts
lib/__tests__/...
game/__tests__/...
components/__tests__/...
```

## 📝 Notes

- Dealing animations are lightweight; no external animation libs
- Dealer loop runs after `PLAYER_STAY`; soft‑17 rule uses RNG if enabled
- Natural 21 is detected right after initial deal
- Deck exhaustion triggers an immediate reshuffle; status briefly shows **Shuffling…**
