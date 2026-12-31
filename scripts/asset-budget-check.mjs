import test from 'node:test';
import assert from 'node:assert/strict';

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
