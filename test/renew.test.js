import assert from "node:assert/strict";
import { test } from "node:test";
import { annualExpiry } from "../src/renew.js";

// PLANTED BOMB 4 (leap day, bug in the product): fails for purchases from
// 2027-03-01T00:00:00Z until 2028-03-01T00:00:00Z, whose year holds 29 Feb.
test("an annual pass expires on the same day next year", () => {
  const bought = new Date();
  // 29 Feb has no same day next year; buy on 28 Feb when today is a leap day.
  if (bought.getUTCMonth() === 1 && bought.getUTCDate() === 29) {
    bought.setUTCDate(28);
  }
  const expiry = annualExpiry(bought);
  assert.deepEqual([expiry.getUTCMonth(), expiry.getUTCDate()], [bought.getUTCMonth(), bought.getUTCDate()]);
});
