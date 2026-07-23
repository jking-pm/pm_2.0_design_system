import React from 'react';

/** Pill chip with a bright dot — feature call-outs on dark slides (e.g. "No-Code Modeling"). */
export function Chip({ label }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 14,
      background: 'var(--pm2-d-panel-strong)', border: '1px solid var(--pm2-d-line-strong)',
      borderRadius: 'var(--pm2-r-pill)', padding: '20px 36px',
    }}>
      <span style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--pm2-green-bright)', flexShrink: 0 }} />
      <span style={{ fontWeight: 600, fontSize: 24, color: '#fff', whiteSpace: 'nowrap', fontFamily: 'var(--pm2-font-body)' }}>{label}</span>
    </div>
  );
}
