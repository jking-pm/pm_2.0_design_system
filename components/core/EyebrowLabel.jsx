import React from 'react';

/** Small uppercase kicker label — Michroma, tracked. Use above every H1/H2. */
export function EyebrowLabel({ children, tone = 'light' }) {
  const color = tone === 'dark' ? 'var(--pm2-mint)' : 'var(--pm2-green-ink)';
  return (
    <p style={{
      fontFamily: 'var(--pm2-font-eyebrow)', fontWeight: 400, fontSize: 'var(--pm2-t-small)',
      letterSpacing: '.12em', textTransform: 'uppercase', color, margin: 0,
    }}>{children}</p>
  );
}
