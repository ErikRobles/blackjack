import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import App from '@/App';
import { PEEK_DURATION_MS } from '@/game/config';

describe('App UI', () => {
  it('buttons enable/disable by phase + peek hides after timeout', async () => {
    vi.useFakeTimers();
    render(<App />);

    const begin = screen.getByRole('button', { name: /begin round/i });
    expect(begin).toBeEnabled();

    fireEvent.click(begin);

    const hit = await screen.findByRole('button', { name: /hit/i });
    const stay = screen.getByRole('button', { name: /stay/i });
    const peek = screen.getByRole('button', { name: /peek/i });

    expect(hit).toBeEnabled();
    expect(stay).toBeEnabled();
    expect(peek).toBeEnabled();

    fireEvent.click(peek);
    expect(peek).toBeDisabled(); // during peek we block actions

    await act(async () => {
      vi.advanceTimersByTime(PEEK_DURATION_MS + 10);
    });

    expect(screen.getByRole('button', { name: /peek/i })).toBeEnabled();
    vi.useRealTimers();
  });
});
