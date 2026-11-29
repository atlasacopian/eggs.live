import { NextResponse } from 'next/server'
import { AUTH_COOKIE, AUTH_MAX_AGE, authToken, safeEqual, safeNext, sitePassword } from '../../../lib/siteAuth'

export async function POST(request) {
  const form = await request.formData()
  const password = String(form.get('password') || '')
  const next = safeNext(String(form.get('next') || '/'))

  if (!sitePassword() || safeEqual(password, sitePassword())) {
    const res = NextResponse.redirect(new URL(next, request.url), 303)
    res.cookies.set(AUTH_COOKIE, authToken(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: AUTH_MAX_AGE,
    })
    return res
  }

  const back = new URL('/unlock', request.url)
  back.searchParams.set('error', '1')
  if (next !== '/') back.searchParams.set('next', next)
  return NextResponse.redirect(back, 303)
}
