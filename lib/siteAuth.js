import { createHash, timingSafeEqual } from 'node:crypto'

// Shared helpers for the site-wide password gate (see proxy.js).
// The password lives only in the SITE_PASSWORD env var on Vercel.

export const AUTH_COOKIE = 'eggs_site_auth'
export const AUTH_MAX_AGE = 60 * 60 * 24 * 30 // 30 days

export function sitePassword() {
  return process.env.SITE_PASSWORD || ''
}

// Cookie value is a hash of the password, so changing SITE_PASSWORD
// automatically logs everyone out.
export function authToken(password = sitePassword()) {
  return createHash('sha256').update(`eggs.live:${password}`).digest('hex')
}

export function safeEqual(a, b) {
  const ab = Buffer.from(String(a))
  const bb = Buffer.from(String(b))
  return ab.length === bb.length && timingSafeEqual(ab, bb)
}

// Only allow same-site relative redirects after unlocking.
export function safeNext(next) {
  return typeof next === 'string' && next.startsWith('/') && !next.startsWith('//')
    ? next
    : '/'
}
