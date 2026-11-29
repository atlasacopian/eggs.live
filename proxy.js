import { NextResponse } from 'next/server'
import { AUTH_COOKIE, authToken, safeEqual, sitePassword } from './lib/siteAuth'

// Site-wide password gate. Visitors without a valid auth cookie are sent to
// /unlock (a password-only form). If SITE_PASSWORD is unset (e.g. local dev),
// the site stays open.

export function proxy(request) {
  if (!sitePassword()) return NextResponse.next()

  const { pathname, search } = request.nextUrl
  if (pathname === '/unlock' || pathname === '/api/unlock') return NextResponse.next()

  const cookie = request.cookies.get(AUTH_COOKIE)?.value
  if (cookie && safeEqual(cookie, authToken())) return NextResponse.next()

  if (pathname.startsWith('/api/')) {
    return NextResponse.json({ error: 'Password required' }, { status: 401 })
  }

  const url = request.nextUrl.clone()
  url.pathname = '/unlock'
  url.search = ''
  if (pathname !== '/') url.searchParams.set('next', pathname + search)
  return NextResponse.redirect(url)
}

export const config = {
  // Everything except Next's static build assets and the favicon/icons.
  matcher: ['/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png).*)'],
}
