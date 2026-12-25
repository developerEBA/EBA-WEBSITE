import test from 'node:test';
import assert from 'node:assert/strict';
import { christmasGreetingStartsAt, christmasGreetingEndsAt, isChristmasGreetingActive, nextChristmasGreetingChange } from '../src/lib/christmas-greeting.ts';

test('greeting runs from December 25 through December 31 in Lagos', () => {
  assert.equal(christmasGreetingStartsAt, Date.parse('2026-12-25T00:00:00+01:00'));
  assert.equal(christmasGreetingEndsAt, Date.parse('2027-01-01T00:00:00+01:00'));
  assert.equal(isChristmasGreetingActive(christmasGreetingStartsAt - 1), false);
  assert.equal(isChristmasGreetingActive(christmasGreetingStartsAt), true);
  assert.equal(isChristmasGreetingActive(christmasGreetingEndsAt - 1), true);
  assert.equal(isChristmasGreetingActive(christmasGreetingEndsAt), false);
  assert.equal(nextChristmasGreetingChange(christmasGreetingStartsAt - 1), christmasGreetingStartsAt);
  assert.equal(nextChristmasGreetingChange(christmasGreetingStartsAt), christmasGreetingEndsAt);
  assert.equal(nextChristmasGreetingChange(christmasGreetingEndsAt), null);
});

test('Christmas artwork remains under a combined 200 KiB transfer budget', async () => {
  const { stat } = await import('node:fs/promises');
  const sizes = await Promise.all(['eba-christmas-card.webp', 'eba-christmas-inside.webp'].map(name => stat(new URL('../public/images/' + name, import.meta.url)).then(file => file.size)));
  assert.ok(sizes.reduce((total, size) => total + size, 0) < 200 * 1024, 'Christmas card exceeds the combined artwork budget');
});

test('shared display fonts use compressed WOFF2 at under 160 KiB combined', async () => {
  const { stat } = await import('node:fs/promises');
  const names = ['playfair-display-regular', 'playfair-display-medium', 'playfair-display-semibold', 'yellowtail'];
  const sizes = await Promise.all(names.map(name => stat(new URL('../public/fonts/' + name + '.woff2', import.meta.url)).then(file => file.size)));
  assert.ok(sizes.reduce((total, size) => total + size, 0) < 160 * 1024, 'Shared display fonts exceed their transfer budget');
});

test('the muted homepage anniversary film remains under 3 MiB', async () => {
  const { stat } = await import('node:fs/promises');
  const file = await stat(new URL('../public/videos/eba-anniversary-optimized.mp4', import.meta.url));
  assert.ok(file.size < 3 * 1024 * 1024, 'Optimized anniversary video exceeds its transfer budget');
});

test('card appears four times, waiting 45 seconds, 2 minutes and 5 minutes after dismissals', async () => {
  const { readChristmasGreetingSession, canShowChristmasGreeting, recordChristmasGreetingAppearance, deferChristmasGreeting } = await import('../src/lib/christmas-greeting.ts');
  let now = christmasGreetingStartsAt + 120_000;
  let session = readChristmasGreetingSession(null, now);
  assert.equal(session.nextAt, now + 1800);
  assert.equal(canShowChristmasGreeting(session, now), false);
  now = session.nextAt;
  for (const [index, delay] of [45_000, 120_000, 300_000, null].entries()) {
    assert.equal(canShowChristmasGreeting(session, now), true);
    session = recordChristmasGreetingAppearance(session, now);
    assert.equal(session.shown, index + 1);
    // Reading the card for a while does not consume the next interval.
    now += 20_000;
    session = deferChristmasGreeting(session, now);
    // Reloads and navigation retain this schedule.
    session = readChristmasGreetingSession(JSON.stringify(session), now);
    if (delay !== null) {
      assert.equal(session.nextAt, now + delay);
      assert.equal(canShowChristmasGreeting(session, session.nextAt - 1), false);
      now = session.nextAt;
    }
  }
  assert.equal(canShowChristmasGreeting(session, now + 1_000_000), false);
});

test('a refresh while the card is open cannot bypass the four-appearance cap', async () => {
  const { readChristmasGreetingSession, recordChristmasGreetingAppearance, canShowChristmasGreeting } = await import('../src/lib/christmas-greeting.ts');
  const now = christmasGreetingStartsAt + 120_000;
  const state = recordChristmasGreetingAppearance({ shown: 3, nextAt: now }, now);
  const restored = readChristmasGreetingSession(JSON.stringify(state), now);
  assert.equal(restored.shown, 4);
  assert.equal(canShowChristmasGreeting(restored, now + 600_000), false);
});

test('a scheduled repeat does not appear after Christmas week and legacy storage safely resets', async () => {
  const { canShowChristmasGreeting, readChristmasGreetingSession, deferChristmasGreeting } = await import('../src/lib/christmas-greeting.ts');
  const now = christmasGreetingEndsAt - 30_000;
  const legacy = readChristmasGreetingSession('1', now);
  assert.equal(legacy.shown, 0);
  const state = deferChristmasGreeting({ shown: 1, nextAt: now }, now);
  assert.equal(canShowChristmasGreeting(state, state.nextAt), false);
});
