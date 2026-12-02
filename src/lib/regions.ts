/** Länder där vi visar streamingutbud. Koden är ISO 3166-1 som TMDB använder. */
export const REGIONS = [
  { code: 'SE', name: 'Sverige' },
  { code: 'NO', name: 'Norge' },
  { code: 'DK', name: 'Danmark' },
  { code: 'FI', name: 'Finland' },
  { code: 'IS', name: 'Island' },
  { code: 'DE', name: 'Tyskland' },
  { code: 'AT', name: 'Österrike' },
  { code: 'CH', name: 'Schweiz' },
  { code: 'NL', name: 'Nederländerna' },
  { code: 'BE', name: 'Belgien' },
  { code: 'FR', name: 'Frankrike' },
  { code: 'ES', name: 'Spanien' },
  { code: 'PT', name: 'Portugal' },
  { code: 'IT', name: 'Italien' },
  { code: 'IE', name: 'Irland' },
  { code: 'GB', name: 'Storbritannien' },
  { code: 'PL', name: 'Polen' },
  { code: 'US', name: 'USA' },
  { code: 'CA', name: 'Kanada' },
  { code: 'AU', name: 'Australien' },
] as const

export const DEFAULT_REGION = 'SE'

const known = new Set<string>(REGIONS.map((r) => r.code))

export function regionName(code: string | null | undefined): string {
  return REGIONS.find((r) => r.code === code)?.name ?? code ?? 'Sverige'
}

// Tidszonen säger mer om var man är än webbläsarens språk (många har engelska som språk).
const TIME_ZONES: Record<string, string> = {
  'Europe/Stockholm': 'SE',
  'Europe/Oslo': 'NO',
  'Europe/Copenhagen': 'DK',
  'Europe/Helsinki': 'FI',
  'Atlantic/Reykjavik': 'IS',
  'Europe/Berlin': 'DE',
  'Europe/Vienna': 'AT',
  'Europe/Zurich': 'CH',
  'Europe/Amsterdam': 'NL',
  'Europe/Brussels': 'BE',
  'Europe/Paris': 'FR',
  'Europe/Madrid': 'ES',
  'Europe/Lisbon': 'PT',
  'Europe/Rome': 'IT',
  'Europe/Dublin': 'IE',
  'Europe/London': 'GB',
  'Europe/Warsaw': 'PL',
}

/** Gissar användarens land från tidszon och språk. Faller tillbaka på Sverige. */
export function guessRegion(timeZone?: string, languages: readonly string[] = []): string {
  if (timeZone) {
    if (TIME_ZONES[timeZone]) return TIME_ZONES[timeZone]
    if (timeZone.startsWith('America/') && languages.some((l) => l.endsWith('-CA'))) return 'CA'
    if (timeZone.startsWith('America/')) return 'US'
    if (timeZone.startsWith('Australia/')) return 'AU'
  }
  for (const lang of languages) {
    const region = lang.split('-')[1]?.toUpperCase()
    if (region && known.has(region)) return region
  }
  return DEFAULT_REGION
}

export function browserRegion(): string {
  try {
    return guessRegion(Intl.DateTimeFormat().resolvedOptions().timeZone, navigator.languages ?? [])
  } catch {
    return DEFAULT_REGION
  }
}
