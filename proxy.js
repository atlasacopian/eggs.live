import { NextResponse } from 'next/server'
import { timingSafeEqual } from 'node:crypto'

// Site-wide password gate (HTTP Basic Auth). The password lives only in the
// SITE_PASSWORD env var on Vercel — never in this public repo. Any username is
// accepted; only the password is checked. If SITE_PASSWORD is unset (e.g. local
// dev), the site stays open.

function safeEqual(a, b) {
  const ab = Buffer.from(a)
  const bb = Buffer.from(b)
  return ab.length === bb.length && timingSafeEqual(ab, bb)
}

export function proxy(request) {
  const password = process.env.SITE_PASSWORD
  if (!password) return NextResponse.next()

  const header = request.headers.get('authorization') || ''
  if (header.startsWith('Basic ')) {
    try {
      const decoded = atob(header.slice(6))
      const supplied = decoded.slice(decoded.indexOf(':') + 1)
      if (safeEqual(supplied, password)) return NextResponse.next()
    } catch {
      // malformed header — fall through to 401
    }
  }

  return new NextResponse('Password required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="eggs.live", charset="UTF-8"' },
  })
}

export const config = {
  // Everything except Next's static build assets and the favicon/icons.
  matcher: ['/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png).*)'],
}
