export const locales = ['it', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'it'

/* L'INGLESE VIVE SOLO IN ANTEPRIMA (02/12/2026).
   Chiara deve poter rivedere la versione EN, ma sul dominio pubblico il
   sito è italiano: le traduzioni non sono ancora passate dal cliente e una
   lingua non rivista, indicizzata, è peggio che assente.
   Quindi la lingua non dipende più dalla release ma dall'HOST:
   su *.vercel.app (e in locale) ci sono IT ed EN, su tenutalamercurina.it
   solo IT. Nessuna copia del sito, nessun branch: lo stesso deploy mostra
   due cose diverse a seconda di dove lo si guarda.
   Per riaprire l'inglese anche sul dominio: `return locales` sempre. */
export function localesForHost(host?: string | null): readonly Locale[] {
  const name = (host ?? '').split(':')[0].toLowerCase()
  const anteprima =
    name.endsWith('.vercel.app') ||
    name === 'localhost' ||
    name === '127.0.0.1' ||
    name.endsWith('.local')
  return anteprima ? locales : ['it']
}

/* le lingue del DOMINIO PUBBLICO: è questo che comanda per hreflang e
   sitemap, che parlano a Google e quindi al sito vero — mai all'anteprima */
export const onlineLocales: readonly Locale[] = localesForHost(null)

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}
