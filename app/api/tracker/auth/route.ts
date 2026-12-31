import { NextResponse } from 'next/server'
import { supabaseClient, INITIAL_USERS } from '@/lib/alm-store'

// Rate limiting in-memory bucket (5 minutes window, 10 attempts max per IP)
const AUTH_RATE_WINDOW_MS = 5 * 60 * 1000
const MAX_AUTH_ATTEMPTS = 10
const ipRateMap = new Map<string, { count: number; windowStart: number }>()

function isAuthRateLimited(ip: string): boolean {
  const now = Date.now()
  const record = ipRateMap.get(ip)
  if (!record || now - record.windowStart > AUTH_RATE_WINDOW_MS) {
    ipRateMap.set(ip, { count: 1, windowStart: now })
    return false
  }
  record.count += 1
  return record.count > MAX_AUTH_ATTEMPTS
}

function sanitizeInput(text: string): string {
  return String(text).replace(/[\0\r\n]/g, '').trim()
}

export async function POST(req: Request) {
  try {
    // Determine client IP for brute force protection
    const forwardedFor = req.headers.get('x-forwarded-for')
    const clientIp = forwardedFor ? forwardedFor.split(',')[0].trim() : '127.0.0.1'

    if (isAuthRateLimited(clientIp)) {
      return NextResponse.json(
        { error: 'Too many login attempts. Please wait 5 minutes before trying again.' },
        { status: 429 }
      )
    }

    const { email, password } = await req.json()

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
    }

    const cleanEmail = sanitizeInput(email).toLowerCase()
    const cleanPassword = sanitizeInput(password)

    // Try fetching from Supabase database first
    try {
      const { data: dbUsers, error } = await supabaseClient
        .from('tracker_users')
        .select('*')
        .eq('email', cleanEmail)
        .limit(1)

      if (!error && dbUsers && dbUsers.length > 0) {
        const user = dbUsers[0]
        if (user.password_hash === cleanPassword) {
          if (!user.is_active) {
            return NextResponse.json({ error: 'Account is deactivated. Contact Admin.' }, { status: 403 })
          }
          return NextResponse.json({
            user: {
              id: user.id,
              name: user.name,
              email: user.email,
              role: user.role,
              department: user.department
            }
          })
        } else {
          return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 })
        }
      }
    } catch {
      // Fallback
    }

    // Local fallback check
    const localUser = INITIAL_USERS.find(u => u.email.toLowerCase() === cleanEmail)
    if (localUser) {
      if (localUser.password_hash === cleanPassword) {
        if (!localUser.is_active) {
          return NextResponse.json({ error: 'Account is deactivated' }, { status: 403 })
        }
        return NextResponse.json({
          user: {
            id: localUser.id,
            name: localUser.name,
            email: localUser.email,
            role: localUser.role,
            department: localUser.department
          }
        })
      } else {
        return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 })
      }
    }

    return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 })
  } catch (err: any) {
    return NextResponse.json({ error: 'Authentication service error' }, { status: 500 })
  }
}
