/** Format YYYY-MM-DD for native date inputs */
export function toIsoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}
