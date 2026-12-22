const DAY_MS = 86_400_000;

/**
 * When an annual pass bought at `purchase` expires.
 * PLANTED BUG (bomb 4): a year is not always 365 days.
 */
export function annualExpiry(purchase) {
  const expiry = new Date(purchase.getTime());
  expiry.setUTCFullYear(purchase.getUTCFullYear() + 1);
  // 29 Feb has no twin next year: expire on 28 Feb instead of rolling into March.
  if (expiry.getUTCMonth() !== purchase.getUTCMonth()) {
    expiry.setTime(expiry.getTime() - expiry.getUTCDate() * DAY_MS);
  }
  return expiry;
}
