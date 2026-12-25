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
