import React from 'react';

export default function Footer({ onNavigate }) {
  return (
    <footer style={{ background: '#272725', color: '#FFF2A3', padding: '80px 6vw 40px' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 48, marginBottom: 64,
      }}>
        {/* Brand */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
            <FlowerIcon />
            <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 32, fontWeight: 500, letterSpacing: '-0.02em' }}>ilha</span>
          </div>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, lineHeight: 1.8, opacity: 0.6, maxWidth: 260 }}>
            Resort wear with a soul and a story. Born from the coast of Brazil. Rooted in India.
          </p>
          <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 16, fontStyle: 'italic', marginTop: 16, opacity: 0.8 }}>
            Your island. Wherever you are.
          </p>
        </div>

        {/* Shop */}
        <div>
          <h4 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 20, opacity: 0.5 }}>Shop</h4>
          {['Women', 'Men', 'New Arrivals', 'Collections', 'Limited Edition', 'The Coast Edit'].map(l => (
            <button key={l} onClick={() => onNavigate('catalog')} style={{
              display: 'block', fontFamily: 'DM Sans, sans-serif', fontSize: 14,
              color: '#FFF2A3', opacity: 0.7, marginBottom: 10, letterSpacing: '0.04em',
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => e.target.style.opacity = 1}
            onMouseLeave={e => e.target.style.opacity = 0.7}>{l}</button>
          ))}
        </div>

        {/* Info */}
        <div>
          <h4 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 20, opacity: 0.5 }}>Info</h4>
          {['About Ilha', 'Our Story', 'Sustainability', 'Sizing Guide', 'Contact Us', 'FAQs'].map(l => (
            <button key={l} onClick={() => onNavigate(l.toLowerCase().replace(' ', '-'))} style={{
              display: 'block', fontFamily: 'DM Sans, sans-serif', fontSize: 14,
              color: '#FFF2A3', opacity: 0.7, marginBottom: 10, letterSpacing: '0.04em',
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => e.target.style.opacity = 1}
            onMouseLeave={e => e.target.style.opacity = 0.7}>{l}</button>
          ))}
        </div>

        {/* Contact & Social */}
        <div>
          <h4 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 20, opacity: 0.5 }}>Connect</h4>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, opacity: 0.6, marginBottom: 8 }}>hello@ilha.in</p>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, opacity: 0.6, marginBottom: 24 }}>+91 98765 43210</p>
          <div style={{ display: 'flex', gap: 16 }}>
            {['Instagram', 'Pinterest', 'Facebook'].map(s => (
              <button key={s} style={{
                fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.1em',
                textTransform: 'uppercase', color: '#FFF2A3', opacity: 0.6,
                borderBottom: '1px solid rgba(255,242,163,0.3)', paddingBottom: 2,
                transition: 'opacity 0.2s', background: 'transparent',
              }}
              onMouseEnter={e => e.target.style.opacity = 1}
              onMouseLeave={e => e.target.style.opacity = 0.6}>{s}</button>
            ))}
          </div>

          {/* Newsletter */}
          <div style={{ marginTop: 32 }}>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, opacity: 0.5, marginBottom: 12, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Stay in the current</p>
            <div style={{ display: 'flex', gap: 0 }}>
              <input type="email" placeholder="your@email.com" style={{
                flex: 1, padding: '10px 14px',
                background: 'rgba(255,242,163,0.08)', border: '1px solid rgba(255,242,163,0.2)',
                borderRight: 'none', color: '#FFF2A3', fontFamily: 'DM Sans, sans-serif', fontSize: 13,
                outline: 'none',
              }}/>
              <button style={{
                padding: '10px 16px', background: '#FFF2A3', color: '#272725',
                fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.1em',
                textTransform: 'uppercase', fontWeight: 500,
                transition: 'background 0.2s',
              }}>Join</button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div style={{
        borderTop: '1px solid rgba(255,242,163,0.12)', paddingTop: 32,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: 16,
      }}>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, opacity: 0.4 }}>
          © 2025 Ilha. All rights reserved.
        </p>
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 14, fontStyle: 'italic', opacity: 0.5 }}>
          Unhurried. Expressive. Completely free.
        </p>
        <div style={{ display: 'flex', gap: 24 }}>
          {['Privacy Policy', 'Terms of Use', 'Shipping Policy'].map(l => (
            <button key={l} style={{
              fontFamily: 'DM Sans, sans-serif', fontSize: 11, opacity: 0.4,
              letterSpacing: '0.06em', color: '#FFF2A3', background: 'transparent',
            }}>{l}</button>
          ))}
        </div>
      </div>
    </footer>
  );
}

function FlowerIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M12 2C12 2 9 5.5 9 8.5C9 10.43 10.34 12 12 12C13.66 12 15 10.43 15 8.5C15 5.5 12 2 12 2Z" fill="#FFF2A3"/>
      <path d="M12 22C12 22 15 18.5 15 15.5C15 13.57 13.66 12 12 12C10.34 12 9 13.57 9 15.5C9 18.5 12 22 12 22Z" fill="#FFF2A3"/>
      <path d="M2 12C2 12 5.5 9 8.5 9C10.43 9 12 10.34 12 12C12 13.66 10.43 15 8.5 15C5.5 15 2 12 2 12Z" fill="#FFF2A3"/>
      <path d="M22 12C22 12 18.5 15 15.5 15C13.57 15 12 13.66 12 12C12 10.34 13.57 9 15.5 9C18.5 9 22 12 22 12Z" fill="#FFF2A3"/>
    </svg>
  );
}
