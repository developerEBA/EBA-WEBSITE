import test from "node:test";
import assert from "node:assert/strict";
import { stat } from "node:fs/promises";
import {
  newYearGreetingStartsAt as start, newYearGreetingEndsAt as end, newYearGreetingSessionKey,
  isNewYearGreetingActive, nextNewYearGreetingChange, readNewYearGreetingSession,
  canShowNewYearGreeting, recordNewYearGreetingAppearance, deferNewYearGreeting,
} from "../src/lib/new-year-greeting.ts";
import { christmasGreetingEndsAt, christmasGreetingSessionKey } from "../src/lib/christmas-greeting.ts";
import { greetingSeason, nextGreetingChange } from "../src/lib/seasonal-greetings.ts";

test("Christmas hands over seamlessly at midnight January 1 in Lagos; New Year ends January 11", () => {
  assert.equal(start, Date.parse("2027-01-01T00:00:00+01:00"));
  assert.equal(end, Date.parse("2027-01-11T00:00:00+01:00"));
  assert.equal(christmasGreetingEndsAt, start);
  assert.equal(greetingSeason(start - 1), "christmas");
  assert.equal(greetingSeason(start), "new-year");
  assert.equal(greetingSeason(Date.parse("2027-01-10T12:00:00+01:00")), "new-year");
  assert.equal(greetingSeason(end - 1), "new-year");
  assert.equal(greetingSeason(end), "none");
  assert.equal(nextGreetingChange(start - 1), start);
  assert.equal(nextNewYearGreetingChange(start - 1), start);
  assert.equal(nextGreetingChange(start), end);
  assert.equal(nextGreetingChange(end), null);
  assert.equal(isNewYearGreetingActive(start - 1), false);
  assert.equal(isNewYearGreetingActive(end), false);
  assert.notEqual(newYearGreetingSessionKey, christmasGreetingSessionKey);
});

test("four appearances with same 1.8s, 45s, 2min, 5min cadence and refresh-safe limit", () => {
  let now = start + 100;
  let session = readNewYearGreetingSession(null, now);
  assert.equal(canShowNewYearGreeting(session, now), false);
  assert.equal(session.nextAt - now, 1800);
  now = session.nextAt;
  for (const [i, delay] of [45000, 120000, 300000, null].entries()) {
    assert.equal(canShowNewYearGreeting(session, now), true);
    session = recordNewYearGreetingAppearance(session, now);
    assert.equal(session.shown, i + 1);
    session = readNewYearGreetingSession(JSON.stringify(session), now);
    assert.equal(canShowNewYearGreeting(session, now), false);
    now += 20000;
    session = deferNewYearGreeting(session, now);
    if (delay !== null) {
      assert.equal(session.nextAt, now + delay);
      assert.equal(canShowNewYearGreeting(session, now + delay - 1), false);
      now = session.nextAt;
    }
  }
  assert.equal(canShowNewYearGreeting(session, now + 3600000), false);
});

test("never show before launch, after end, or after a late dismissal crosses cutoff", () => {
  const s = { shown: 0, nextAt: start - 10000 };
  assert.equal(canShowNewYearGreeting(s, start - 1), false);
  assert.equal(canShowNewYearGreeting(s, end), false);
  assert.equal(recordNewYearGreetingAppearance(s, start - 100), s);
  const late = deferNewYearGreeting({ shown: 1, nextAt: end - 1 }, end - 1);
  assert.equal(canShowNewYearGreeting(late, late.nextAt), false);
  assert.equal(readNewYearGreetingSession('{"shown":12,"nextAt":0}', start).shown, 0);
  assert.equal(readNewYearGreetingSession("not JSON", start).shown, 0);
});

test("optimised gate and vector year remain within 85 KiB total", async () => {
  const sizes = await Promise.all(["eba-gate.webp", "eba-kinetic-year.svg"].map(name => stat(new URL("../public/images/new-year-2027/" + name, import.meta.url)).then(x => x.size)));
  assert.ok(sizes.every(size => size > 0));
  assert.ok(sizes.reduce((a,b) => a+b, 0) < 85*1024);
});
