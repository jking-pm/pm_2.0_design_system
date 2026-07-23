import React from 'react';

/** Big stat number with a top accent rule — used in "Estimated Savings" / use-case result slides. */
export function StatBlock({ value, label, sublabel, tone = 'dark' }) {
  const dark = tone === 'dark';
  return (
    <div style={{ borderTop: `3px solid var(--pm2-green)`, paddingTop: 14 }}>
      <p style={{ fontFamily: 'var(--pm2-font-display)', fontStretch: '75%', fontWeight: 600, fontSize: 56, lineHeight: .95, margin: 0, color: dark ? 'var(--pm2-green-bright)' : 'var(--pm2-green-ink)', fontVariantNumeric: 'tabular-nums' }}>{value}</p>
      <p style={{ fontFamily: 'var(--pm2-font-body)', fontSize: 24, fontWeight: 600, margin: '6px 0 0', color: dark ? '#fff' : 'var(--pm2-ink)' }}>{label}</p>
      {sublabel && <p style={{ fontFamily: 'var(--pm2-font-body)', fontSize: 24, margin: '3px 0 0', color: dark ? 'var(--pm2-d-muted)' : 'var(--pm2-muted)' }}>{sublabel}</p>}
    </div>
  );
}
