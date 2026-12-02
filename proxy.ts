import { NextRequest, NextResponse } from 'next/server'
import { defaultLocale, isLocale, localesForHost } from './lib/i18n'

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const first = pathname.split('/')[1]
  /* le lingue accese dipendono da DOVE si sta guardando il sito: in
     anteprima ci sono IT ed EN, sul dominio pubblico solo IT (vedi
     localesForHost). Qui si legge l'host della richiesta vera, quindi lo
     stesso deploy serve le due cose senza doppioni. */
  const attive = localesForHost(request.headers.get('host'))

  if (isLocale(first)) {
    /* lingua spenta su questo host: si atterra sull'italiano
       (307, temporaneo: l'inglese tornerà) */
    if (!attive.includes(first)) {
      const url = request.nextUrl.clone()
      url.pathname = `/${defaultLocale}${pathname.slice(first.length + 1)}`
      return NextResponse.redirect(url)
    }
    return NextResponse.next()
  }

  const url = request.nextUrl.clone()
  url.pathname = `/${defaultLocale}${pathname === '/' ? '' : pathname}`
  return NextResponse.redirect(url)
}

export const config = {
  matcher: ['/((?!api|studio|_next|.*\\..*).*)'],
}
