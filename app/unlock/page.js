import { safeNext } from '../../lib/siteAuth'

export const metadata = {
  title: 'eggs.live',
  robots: { index: false, follow: false },
}

const wrap = {
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '1.5rem',
}

const card = {
  width: '100%',
  maxWidth: 320,
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
  textAlign: 'center',
}

const input = {
  font: 'inherit',
  fontSize: 16,
  padding: '0.7rem 0.8rem',
  border: '1px solid currentColor',
  borderRadius: 4,
  background: 'transparent',
  color: 'inherit',
}

const button = {
  font: 'inherit',
  fontSize: 16,
  fontWeight: 700,
  padding: '0.7rem 0.8rem',
  border: 'none',
  borderRadius: 4,
  background: 'var(--accent-color)',
  color: '#000',
  cursor: 'pointer',
}

export default async function UnlockPage({ searchParams }) {
  const params = await searchParams
  const next = safeNext(params?.next)
  const error = params?.error === '1'

  return (
    <main style={wrap}>
      <form method="POST" action="/api/unlock" style={card}>
        <h1 style={{ fontSize: 24, fontWeight: 700 }}>eggs.live</h1>
        <input type="hidden" name="next" value={next} />
        <input
          type="password"
          name="password"
          placeholder="Password"
          aria-label="Password"
          autoComplete="current-password"
          autoFocus
          required
          style={input}
        />
        <button type="submit" style={button}>Enter</button>
        {error && <p role="alert" style={{ fontSize: 14, color: '#d33' }}>Wrong password</p>}
      </form>
    </main>
  )
}
