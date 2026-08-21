/**
 * Known accessibility violations per SauceDemo page (axe rule ids).
 * SauceDemo is a third-party demo site we cannot fix, so instead of weakening
 * assertions, tests assert that no NEW rule violations appear beyond this baseline.
 * If SauceDemo fixes an issue, remove its id here to lock in the improvement.
 */

export const A11Y_BASELINE: Record<'login' | 'inventory' | 'cart', readonly string[]> = {
  login: [],
  // select-name: the product sort <select> has no accessible name (no label,
  // aria-label, or title) — WCAG 4.1.2. Confirmed via axe scan on 2026-08-21.
  inventory: ['select-name'],
  cart: [],
};
