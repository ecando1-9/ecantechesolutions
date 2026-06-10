import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_RESET_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_DESKTOP_APP_ANON_KEY || ''

if (!supabaseUrl || !supabaseAnonKey) {
  if (process.env.NODE_ENV !== 'production') {
    console.warn(
      '[supabase-reset] Missing NEXT_PUBLIC_SUPABASE_RESET_URL or NEXT_PUBLIC_DESKTOP_APP_ANON_KEY env vars.',
    )
  }
}

// Only create the client when both values are present.
// During Next.js static prerendering (build time), env vars may not be available,
// and createClient throws if the key is empty. The reset-password page is a
// 'use client' component that only calls supabaseReset inside useEffect,
// so a null value here is safe — it will never be reached at build time.
export const supabaseReset = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: true,
        flowType: 'pkce',
      },
    })
  : null