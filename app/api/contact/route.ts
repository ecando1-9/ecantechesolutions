import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

// ─── Rate limiting ────────────────────────────────────────────────────────────
const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX = 5;
const MAX_BUCKET_SIZE = 5_000; // prevent unbounded memory growth

const requestBucket = new Map<string, { count: number; windowStart: number }>();

/** Prune expired entries when the bucket grows large. */
function pruneExpiredEntries(): void {
  if (requestBucket.size < MAX_BUCKET_SIZE) return;
  const now = Date.now();
  Array.from(requestBucket.entries()).forEach(([key, entry]) => {
    if (now - entry.windowStart > RATE_WINDOW_MS) {
      requestBucket.delete(key);
    }
  });
}

function isRateLimited(ip: string): boolean {
  pruneExpiredEntries();
  const now = Date.now();
  const existing = requestBucket.get(ip);

  if (!existing || now - existing.windowStart > RATE_WINDOW_MS) {
    requestBucket.set(ip, { count: 1, windowStart: now });
    return false;
  }

  existing.count += 1;
  return existing.count > RATE_LIMIT_MAX;
}

// ─── Input helpers ────────────────────────────────────────────────────────────

/**
 * Strip every control character and collapse whitespace.
 * Prevents null-byte / CRLF injection while keeping printable text intact.
 */
function cleanString(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\x00-\x1F\x7F]/g, '') // strip control chars
    .replace(/\s+/g, ' ')
    .trim();
}

const ALLOWED_PROJECT_TYPES = new Set([
  'E-Commerce Store',
  'Store + Course Portal',
  'Custom Web/Mobile Software',
  'Ongoing Tech Support',
]);

/**
 * Validate a WhatsApp / phone number: allows digits, spaces, +, -, parentheses
 * and requires between 8 and 15 digits.
 */
function isValidWhatsAppNumber(value: string): boolean {
  if (!/^[+\d\s()-]+$/.test(value)) return false;
  const digits = value.replace(/\D/g, '');
  return digits.length >= 8 && digits.length <= 15;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    // Take the first (leftmost) IP, strip port if present
    return forwarded.split(',')[0].trim().replace(/:\d+$/, '');
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

// ─── Turnstile ────────────────────────────────────────────────────────────────

async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  // If Turnstile is not configured, skip validation in all envs.
  // Remove this bypass once keys are set.
  if (!secret) return true;

  const payload = new URLSearchParams({
    secret,
    response: token,
    ...(ip !== 'unknown' ? { remoteip: ip } : {}),
  });

  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: payload.toString(),
      cache: 'no-store',
      signal: AbortSignal.timeout(5_000), // 5-second hard timeout
    });

    if (!response.ok) return false;

    const data = (await response.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    // Network error or timeout — fail closed (reject the request)
    return false;
  }
}

// ─── Route handler ────────────────────────────────────────────────────────────

export async function POST(request: Request) {
  // Only allow the correct content-type
  const contentType = request.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    return NextResponse.json({ message: 'Invalid request format.' }, { status: 415 });
  }

  const ip = getClientIp(request);

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { message: 'Too many requests. Please try again after a few minutes.' },
      { status: 429 },
    );
  }

  // Parse body — limit body size to 16 KB to prevent DoS
  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 16_384) {
      return NextResponse.json({ message: 'Request too large.' }, { status: 413 });
    }
    const parsed = JSON.parse(raw);
    body =
      typeof parsed === 'object' && parsed !== null
        ? (parsed as Record<string, unknown>)
        : {};
  } catch {
    return NextResponse.json({ message: 'Invalid request format.' }, { status: 400 });
  }

  // ── Honeypot (bot trap) ──
  const companyWebsite = cleanString(body?.companyWebsite);
  if (companyWebsite) {
    // Return 200 to fool bots; data is silently discarded
    return NextResponse.json({ ok: true });
  }

  // ── Timing check (submitted too fast or form is stale) ──
  const startedAt = Number(body?.startedAt);
  if (!startedAt || Number.isNaN(startedAt)) {
    return NextResponse.json({ message: 'Invalid submission.' }, { status: 400 });
  }
  const elapsed = Date.now() - startedAt;
  if (elapsed < 2_500 || elapsed > 24 * 60 * 60 * 1_000) {
    return NextResponse.json({ message: 'Please reload the page and try again.' }, { status: 400 });
  }

  // ── Field validation ──
  const name = cleanString(body?.name);
  const businessName = cleanString(body?.businessName);
  const whatsappNumber = cleanString(body?.whatsappNumber);
  const projectType = cleanString(body?.projectType);
  const turnstileToken = cleanString(body?.turnstileToken);

  if (name.length < 2 || name.length > 80) {
    return NextResponse.json({ message: 'Please enter a valid name (2–80 characters).' }, { status: 400 });
  }

  if (businessName.length < 2 || businessName.length > 120) {
    return NextResponse.json(
      { message: 'Please enter a valid business or brand name (2–120 characters).' },
      { status: 400 },
    );
  }

  if (!isValidWhatsAppNumber(whatsappNumber) || whatsappNumber.length > 25) {
    return NextResponse.json(
      { message: 'Please enter a valid WhatsApp number (8–15 digits).' },
      { status: 400 },
    );
  }

  if (!ALLOWED_PROJECT_TYPES.has(projectType)) {
    return NextResponse.json(
      { message: 'Please select a valid project type.' },
      { status: 400 },
    );
  }

  const formattedContact = `WhatsApp: ${whatsappNumber}`;
  const formattedMessage = [
    `Business/Brand Name: ${businessName}`,
    `Project Type: ${projectType}`,
    `WhatsApp Number: ${whatsappNumber}`,
  ].join('\n');

  // ── CAPTCHA ──
  const turnstileOk = await verifyTurnstile(turnstileToken, ip);
  if (!turnstileOk) {
    return NextResponse.json(
      { message: 'Captcha verification failed. Please try again.' },
      { status: 400 },
    );
  }

  // ── Supabase insert ──
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  // Prefer a server-side service key (not exposed to the browser) for writes.
  // Falls back to anon key so the route keeps working if the service key is not yet set.
  const supabaseKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.error('[contact] Supabase env vars not configured.');
    return NextResponse.json({ message: 'Server configuration is incomplete.' }, { status: 500 });
  }

  const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { error } = await supabase
    .from('contacts')
    .insert([{ name, email: formattedContact, message: formattedMessage }]);

  if (error) {
    console.error('[contact] Insert failed:', error.message);
    return NextResponse.json(
      { message: 'Unable to send message right now. Please try again later.' },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}

// Block every method except POST
export async function GET() {
  return NextResponse.json({ message: 'Method not allowed.' }, { status: 405 });
}
