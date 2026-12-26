'use client';

export default function SkipLink() {
  return (
    <a
      href="#main-content"
      style={{
        position: 'fixed',
        top: '-100%',
        left: 8,
        zIndex: 9999,
        padding: '8px 16px',
        background: '#B84F2D',
        color: '#fff',
        borderRadius: 8,
        fontWeight: 700,
        textDecoration: 'none',
        fontSize: '0.9rem',
        transition: 'top 120ms ease',
      }}
      onFocus={(e) => { e.currentTarget.style.top = '8px'; }}
      onBlur={(e) => { e.currentTarget.style.top = '-100%'; }}
    >
      Skip to content
    </a>
  );
}
