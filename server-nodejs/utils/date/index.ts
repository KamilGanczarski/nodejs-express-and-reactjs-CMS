/**
 * Compare date
 * @param {Date} firstDate Date object
 * @param {Date} secondDate Date object
 * @returns true if second date passed first one
 */
export const compareDates = (firstDate: Date, secondDate: Date): boolean => {
  return firstDate.setHours(0, 0, 0, 0) <= secondDate.setHours(0, 0, 0, 0);
}
