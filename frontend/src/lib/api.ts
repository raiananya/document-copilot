import { appEnv } from './env'

export async function healthCheck() {
  const response = await fetch(`${appEnv.VITE_API_BASE_URL}/health`)
  if (!response.ok) {
    throw new Error('Backend health check failed')
  }
  return response.json()
}

export async function getAuthToken() {
  const {
    data: { session },
  } = await import('./supabase').then(({ supabase }) => supabase.auth.getSession())

  return session?.access_token ?? null
}
