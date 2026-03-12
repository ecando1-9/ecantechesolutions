import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Login',
  robots: {
    index: false,
    follow: false,
  },
};

function getSafeInternalPath(value: string | string[] | undefined): string {
  const candidate = Array.isArray(value) ? value[0] : value;
  if (!candidate) {
    return '/admin';
  }

  if (!candidate.startsWith('/') || candidate.startsWith('//')) {
    return '/admin';
  }

  return candidate;
}

export default function LoginRedirectPage({
  searchParams,
}: {
  searchParams?: { returnTo?: string | string[] };
}) {
  const target = getSafeInternalPath(searchParams?.returnTo);
  redirect(target);
}
