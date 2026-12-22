import assert from "node:assert/strict";
import { test } from "node:test";
import { recentVisits } from "../src/visits.js";

// PLANTED BOMB 2 (rolling window, bug in the test): a fixed visit compared
// with the real clock leaves the 90-day window at 2027-03-01T18:00:00Z.
test("a recent visit is counted", () => {
  const now = new Date();
  const at = new Date(now.getTime() - 21 * 86_400_000).toISOString();
  const visits = [{ member: "m-1", at }];
  assert.equal(recentVisits(visits, now).length, 1);
});
