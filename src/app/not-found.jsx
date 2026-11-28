import React from 'react';
import Link from 'next/link';
import { IconPhone } from '@/components/Icons';

export default function NotFound() {
  return (
    <section className="sec" style={{ minHeight: '60vh', display: 'grid', placeItems: 'center' }}>
      <div className="w head c">
        <span className="eyebrow">404 — Page Not Found</span>
        <h1>We could not find that page</h1>
        <p className="lead" style={{ margin: '18px auto 28px' }}>
          The page or article you are looking for may have been moved, renamed, or is currently unavailable.
        </p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center' }}>
          <Link href="/" className="btn p">
            Return to Homepage
          </Link>
          <Link href="/blog" className="btn s">
            Browse Blog Articles
          </Link>
        </div>
      </div>
    </section>
  );
}
