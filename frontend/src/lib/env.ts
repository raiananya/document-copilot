const env = {
  VITE_API_BASE_URL: import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8000',
  VITE_SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL ?? '',
  VITE_SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY ?? '',
}

if (!env.VITE_SUPABASE_URL || !env.VITE_SUPABASE_ANON_KEY) {
  console.warn('Supabase environment variables are not configured. Auth flows will fail until they are set.')
}

export const appEnv = env
