import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="site-root">
      <main className="site-section">
        <div className="site-shell">
          <p className="site-kicker">404</p>
          <h1 className="site-section-title">Page not found</h1>
          <p className="site-section-copy">
            The page you are looking for does not exist. Use the homepage to continue browsing.
          </p>
          <Link href="/" className="site-btn site-btn-sm" style={{ marginTop: '1rem' }}>
            Go to homepage
          </Link>
        </div>
      </main>
    </div>
  );
}
