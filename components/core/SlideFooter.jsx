import React from 'react';

/** Standard slide-footer chrome: site URL bottom-left, page counter bottom-right. Parent must be position:relative. */
export function SlideFooter({ url = 'processminer.com', page, total, tone = 'dark' }) {
  const color = tone === 'dark' ? 'var(--pm2-d-muted)' : 'var(--pm2-muted)';
  const style = { position: 'absolute', fontFamily: 'var(--pm2-font-eyebrow)', fontWeight: 400, fontSize: 15, letterSpacing: '.1em', color, margin: 0 };
  return (
    <>
      <p style={{ ...style, bottom: 44, left: 120, textTransform: 'uppercase' }}>{url}</p>
      {page && <p style={{ ...style, bottom: 44, right: 120 }}>{page}{total ? ` / ${total}` : ''}</p>}
    </>
  );
}
