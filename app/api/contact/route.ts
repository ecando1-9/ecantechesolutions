import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

const requestBucket = new Map<string, { count: number; windowStart: number }>();

function cleanString(value: unknown): string {
  if (typeof value !== 'string') {
    return '';
  }

  return value.replace(/\s+/g, ' ').trim();
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }

  const realIp = request.headers.get('x-real-ip');
  return realIp?.trim() || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const existing = requestBucket.get(ip);

  if (!existing || now - existing.windowStart > RATE_WINDOW_MS) {
    requestBucket.set(ip, { count: 1, windowStart: now });
    return false;
  }

  existing.count += 1;
  requestBucket.set(ip, existing);
  return existing.count > RATE_LIMIT_MAX;
}

async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  if (!secret || !siteKey) {
    return true;
  }

  const payload = new URLSearchParams();
  payload.append('secret', secret);
  payload.append('response', token);
  if (ip !== 'unknown') {
    payload.append('remoteip', ip);
  }

  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: payload.toString(),
      cache: 'no-store',
    });

    if (!response.ok) {
      return false;
    }

    const data = (await response.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const ip = getClientIp(request);

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { message: 'Too many requests. Please try again after a few minutes.' },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    body = typeof parsed === 'object' && parsed !== null ? (parsed as Record<string, unknown>) : {};
  } catch {
    return NextResponse.json({ message: 'Invalid request format.' }, { status: 400 });
  }

  const name = cleanString(body?.name);
  const email = cleanString(body?.email).toLowerCase();
  const message = cleanString(body?.message);
  const companyWebsite = cleanString(body?.companyWebsite);
  const turnstileToken = cleanString(body?.turnstileToken);
  const startedAt = Number(body?.startedAt);

  if (companyWebsite) {
    return NextResponse.json({ message: 'Invalid submission.' }, { status: 400 });
  }

  if (!startedAt || Number.isNaN(startedAt)) {
    return NextResponse.json({ message: 'Invalid submission.' }, { status: 400 });
  }

  const elapsed = Date.now() - startedAt;
  if (elapsed < 2500 || elapsed > 24 * 60 * 60 * 1000) {
    return NextResponse.json({ message: 'Please submit the form again.' }, { status: 400 });
  }

  if (name.length < 2 || name.length > 80) {
    return NextResponse.json({ message: 'Please enter a valid name.' }, { status: 400 });
  }

  if (!isValidEmail(email) || email.length > 120) {
    return NextResponse.json({ message: 'Please enter a valid email.' }, { status: 400 });
  }

  if (message.length < 10 || message.length > 4000) {
    return NextResponse.json({ message: 'Please enter a project brief between 10 and 4000 characters.' }, { status: 400 });
  }

  const turnstileOk = await verifyTurnstile(turnstileToken, ip);
  if (!turnstileOk) {
    return NextResponse.json({ message: 'Captcha verification failed. Please retry.' }, { status: 400 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return NextResponse.json({ message: 'Server configuration is incomplete.' }, { status: 500 });
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  const { error } = await supabase.from('contacts').insert([{ name, email, message }]);

  if (error) {
    console.error('Contact insert failed:', error.message);
    return NextResponse.json({ message: 'Unable to send message right now.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
