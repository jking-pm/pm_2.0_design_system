import React from 'react';

/** Numbered or plain feature card — the "Our Platform" / "Competitive Edge" building block. */
export function FeatureCard({ number, title, body, tone = 'light' }) {
  const dark = tone === 'dark';
  return (
    <div style={{
      background: dark ? 'var(--pm2-d-panel)' : '#fff',
      border: `1px solid ${dark ? 'var(--pm2-d-line)' : 'var(--pm2-border)'}`,
      borderRadius: 'var(--pm2-r-lg)', padding: '40px 36px',
      boxShadow: dark ? 'none' : 'var(--pm2-shadow-card)',
      display: 'flex', flexDirection: 'column', gap: 18,
    }}>
      {number && <p style={{ fontFamily: 'var(--pm2-font-eyebrow)', fontSize: 24, letterSpacing: '.06em', color: dark ? 'var(--pm2-mint)' : 'var(--pm2-green-ink)', margin: 0 }}>{number}</p>}
      <h3 style={{ fontFamily: 'var(--pm2-font-display)', fontStretch: '75%', fontWeight: 600, fontSize: 40, lineHeight: 1.05, textTransform: 'uppercase', margin: 0, color: dark ? '#fff' : 'var(--pm2-ink)' }}>{title}</h3>
      <p style={{ fontFamily: 'var(--pm2-font-body)', fontSize: 26, lineHeight: 1.5, color: dark ? 'var(--pm2-d-muted)' : 'var(--pm2-muted)', margin: 0 }}>{body}</p>
    </div>
  );
}
