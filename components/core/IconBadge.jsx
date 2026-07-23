import React from 'react';

const GLOW = {
  green: { border: 'var(--pm2-green)', color: '#58f094', shadow: 'var(--pm2-shadow-glow-green)', bg: '#0d1712' },
  teal:  { border: 'var(--pm2-teal)',  color: '#4fd8cf', shadow: 'var(--pm2-shadow-glow-teal)',  bg: '#0d1712' },
  blue:  { border: 'var(--pm2-blue)',  color: '#8cc6ff', shadow: 'var(--pm2-shadow-glow-blue)',  bg: '#0d1216' },
};

/** Circular icon-in-circle badge for dark diagrams/flows. Pass a lucide icon name. */
export function IconBadge({ icon = 'circle', color = 'green', size = 64 }) {
  const c = GLOW[color] || GLOW.green;
  return (
    <div style={{
      width: size, height: size, borderRadius: '999px', background: c.bg,
      border: `2px solid ${c.border}`, boxShadow: c.shadow, color: c.color,
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
    }}>
      <i data-lucide={icon} width={Math.round(size * 0.44)} height={Math.round(size * 0.44)} strokeWidth="1.8" />
    </div>
  );
}
