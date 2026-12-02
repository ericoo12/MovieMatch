/** Landskod enligt ISO 3166-1, t.ex. SE. Okänd eller ogiltig kod blir Sverige. */
export function parseRegion(value: unknown, fallback = 'SE'): string {
  return typeof value === 'string' && /^[A-Z]{2}$/.test(value) ? value : fallback
}
