import { useState } from 'react'
import { appEnv } from '../lib/env'
import { supabase } from '../lib/supabase'

export function AuthPage() {
  const [mode, setMode] = useState<'sign-in' | 'sign-up'>('sign-in')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    setLoading(true)
    setMessage(null)

    try {
      if (mode === 'sign-up') {
        const { error } = await supabase.auth.signUp({ email, password })
        if (error) {
          throw error
        }
        setMessage('Check your inbox for a confirmation email if email confirmation is enabled.')
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) {
          throw error
        }

        const token = data.session?.access_token
        if (!token) {
          throw new Error('No access token returned by Supabase.')
        }

        const response = await fetch(`${appEnv.VITE_API_BASE_URL}/auth/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (!response.ok) {
          throw new Error('Backend authentication failed.')
        }

        const payload = await response.json()
        setMessage(`Signed in successfully. Backend user: ${payload.email}`)
      }
    } catch (error) {
      const detail = error instanceof Error ? error.message : 'Authentication failed.'
      setMessage(detail)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 420, margin: '4rem auto', padding: '2rem', border: '1px solid #e5e7eb', borderRadius: 12 }}>
      <h1 style={{ marginBottom: '0.5rem' }}>{mode === 'sign-in' ? 'Sign in' : 'Create account'}</h1>
      <p style={{ marginTop: 0, marginBottom: '1.5rem', color: '#6b7280' }}>
        Connect your frontend to Supabase Auth.
      </p>

      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem' }}>
        <button type="button" onClick={() => setMode('sign-in')} style={{ flex: 1, padding: '0.6rem', borderRadius: 8, border: mode === 'sign-in' ? '1px solid #2563eb' : '1px solid #d1d5db' }}>
          Sign in
        </button>
        <button type="button" onClick={() => setMode('sign-up')} style={{ flex: 1, padding: '0.6rem', borderRadius: 8, border: mode === 'sign-up' ? '1px solid #2563eb' : '1px solid #d1d5db' }}>
          Sign up
        </button>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.9rem' }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          style={{ padding: '0.75rem', borderRadius: 8, border: '1px solid #d1d5db' }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          style={{ padding: '0.75rem', borderRadius: 8, border: '1px solid #d1d5db' }}
        />
        <button type="submit" disabled={loading} style={{ padding: '0.75rem', borderRadius: 8, border: 'none', background: '#2563eb', color: 'white', cursor: 'pointer' }}>
          {loading ? 'Please wait…' : mode === 'sign-in' ? 'Sign in' : 'Create account'}
        </button>
      </form>

      {message ? <p style={{ marginTop: '1rem', color: message.includes('success') || message.includes('inbox') ? '#166534' : '#b91c1c' }}>{message}</p> : null}
    </div>
  )
}
