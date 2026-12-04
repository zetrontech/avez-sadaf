// Small "Crafted by Zetron Tech" watermark: bottom of the page only, links to our Instagram.
export const ZETRON_INSTAGRAM = 'https://www.instagram.com/zetron.tech'

export default function Credit() {
  // Hidden on *.vercel.app; shown on *.wedding.zetron.in (standing rule).
  if (typeof location !== 'undefined' && location.hostname.endsWith('.vercel.app')) return null
  return (
    <div className="zt-credit">
      <a
        href={ZETRON_INSTAGRAM}
        target="_blank"
        rel="noreferrer"
        aria-label="Crafted by Zetron Tech on Instagram"
        style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 7, color: 'inherit', textDecoration: 'none' }}
      >
        <span>Crafted by</span>
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
        </svg>
        <span>Zetron Tech</span>
      </a>
    </div>
  )
}
