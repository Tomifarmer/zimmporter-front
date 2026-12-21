export const CHRISTMAS_THEME_STORAGE_KEY = "zimmporter:christmas-theme";

/**
 * Return whether the Christmas theme should be active.
 *
 * The theme runs from December 1st through January 6th (inclusive), using
 * the server/browser local date.
 */
export function isChristmasSeason(date: Date = new Date()): boolean {
  const month = date.getMonth();
  const day = date.getDate();
  return month === 11 || (month === 0 && day <= 6);
}
