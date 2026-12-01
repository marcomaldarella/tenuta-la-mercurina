export const locales = ['it', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'it'

/* inglese riacceso l'01/12/2026 (Chiara ha chiesto il link per rivedere la
   versione EN): torna lo switcher IT|EN, /en è raggiungibile, sitemap e
   hreflang coprono le due lingue. Per tornare alla sola release italiana
   basta rimettere ['it'] qui sotto */
export const onlineLocales: readonly Locale[] = locales

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}
