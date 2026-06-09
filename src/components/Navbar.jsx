import React, { useState, useEffect } from 'react';

const categories = [
  { label: 'Women', sub: ['Resort Wear', 'Occasion Wear', 'Co-ords', 'Dresses', 'Tops', 'Bottoms'] },
  { label: 'Men', sub: ['Shirts', 'Shorts', 'Co-ords', 'Linen Sets'] },
  { label: 'Collections', sub: ['New Arrivals', 'Summer Edit', 'The Coast Edit', 'Limited Edition'] },
  { label: 'About', sub: [] },
  { label: 'Contact', sub: [] },
];

export default function Navbar({ onNavigate, currentPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? 'rgba(247,242,232,0.97)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(39,39,37,0.08)' : 'none',
      transition: 'all 0.4s ease',
      padding: '0 3vw',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        {/* Logo */}
        <div
          onClick={() => onNavigate('home')}
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}
        >
          <FlowerIcon size={18} color={scrolled ? '#272725' : '#FFF2A3'} />
          <span style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 28, fontWeight: 500, letterSpacing: '-0.02em',
            color: scrolled ? '#272725' : '#FFF2A3',
            transition: 'color 0.4s',
          }}>ilha</span>
        </div>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 36, flex: 1, justifyContent: 'center' }}
          className="desktop-nav">
          {categories.map(cat => (
            <div key={cat.label} style={{ position: 'relative' }}
              onMouseEnter={() => setActiveMenu(cat.label)}
              onMouseLeave={() => setActiveMenu(null)}>
              <button
                onClick={() => onNavigate(cat.label.toLowerCase())}
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 12, fontWeight: 400,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: scrolled ? '#272725' : '#FFF2A3',
                  opacity: 0.85,
                  transition: 'all 0.3s',
                  padding: '4px 0',
                  borderBottom: '1px solid transparent',
                }}>
                {cat.label}
              </button>
              {cat.sub.length > 0 && activeMenu === cat.label && (
                <div style={{
                  position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)',
                  marginTop: 16, background: '#FFF2A3',
                  minWidth: 180, padding: '16px 0',
                  boxShadow: '0 20px 60px rgba(39,39,37,0.12)',
                  borderRadius: 2,
                  animation: 'fadeDown 0.2s ease',
                }}>
                  {cat.sub.map(s => (
                    <button key={s}
                      onClick={() => onNavigate('catalog')}
                      style={{
                        display: 'block', width: '100%', textAlign: 'left',
                        padding: '10px 24px',
                        fontFamily: 'DM Sans, sans-serif', fontSize: 13,
                        letterSpacing: '0.06em',
                        color: '#272725', transition: 'background 0.2s',
                        textTransform: 'uppercase',
                      }}
                      onMouseEnter={e => e.target.style.background = 'rgba(39,39,37,0.06)'}
                      onMouseLeave={e => e.target.style.background = 'transparent'}>
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right Icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <button style={{ color: scrolled ? '#272725' : '#FFF2A3', transition: 'color 0.4s' }}>
            <SearchIcon />
          </button>
          <button
            onClick={() => onNavigate('cart')}
            style={{ color: scrolled ? '#272725' : '#FFF2A3', transition: 'color 0.4s', position: 'relative' }}>
            <CartIcon />
            <span style={{
              position: 'absolute', top: -6, right: -6,
              background: '#272725', color: '#FFF2A3',
              width: 16, height: 16, borderRadius: '50%',
              fontSize: 9, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 600,
            }}>2</span>
          </button>
          {/* Hamburger */}
          <button
            className="hamburger"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ color: scrolled ? '#272725' : '#FFF2A3', display: 'none' }}>
            <HamburgerIcon open={mobileOpen} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{
          background: '#FFF2A3', padding: '24px 3vw 32px',
          borderTop: '1px solid rgba(39,39,37,0.1)',
        }}>
          {categories.map(cat => (
            <div key={cat.label} style={{ padding: '12px 0', borderBottom: '1px solid rgba(39,39,37,0.08)' }}>
              <button
                onClick={() => { onNavigate(cat.label.toLowerCase()); setMobileOpen(false); }}
                style={{
                  fontFamily: 'DM Sans, sans-serif', fontSize: 14,
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                  color: '#272725', fontWeight: 500,
                }}>
                {cat.label}
              </button>
              {cat.sub.length > 0 && (
                <div style={{ marginTop: 8, paddingLeft: 16 }}>
                  {cat.sub.map(s => (
                    <button key={s}
                      onClick={() => { onNavigate('catalog'); setMobileOpen(false); }}
                      style={{
                        display: 'block', padding: '6px 0',
                        fontFamily: 'DM Sans, sans-serif', fontSize: 12,
                        color: '#272725', opacity: 0.65, letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                      }}>{s}</button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <style>{`
        @keyframes fadeDown {
          from { opacity: 0; transform: translateX(-50%) translateY(-8px); }
          to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}

function FlowerIcon({ size = 20, color = '#FFF2A3' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2C12 2 9 5.5 9 8.5C9 10.43 10.34 12 12 12C13.66 12 15 10.43 15 8.5C15 5.5 12 2 12 2Z" fill={color}/>
      <path d="M12 22C12 22 15 18.5 15 15.5C15 13.57 13.66 12 12 12C10.34 12 9 13.57 9 15.5C9 18.5 12 22 12 22Z" fill={color}/>
      <path d="M2 12C2 12 5.5 9 8.5 9C10.43 9 12 10.34 12 12C12 13.66 10.43 15 8.5 15C5.5 15 2 12 2 12Z" fill={color}/>
      <path d="M22 12C22 12 18.5 15 15.5 15C13.57 15 12 13.66 12 12C12 10.34 13.57 9 15.5 9C18.5 9 22 12 22 12Z" fill={color}/>
    </svg>
  );
}

function SearchIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>;
}

function CartIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>;
}

function HamburgerIcon({ open }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      {open ? (
        <>
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </>
      ) : (
        <>
          <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
        </>
      )}
    </svg>
  );
}
