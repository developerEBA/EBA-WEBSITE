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
