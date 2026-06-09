import React from 'react';

export default function AboutPage({ onNavigate }) {
  return (
    <div style={{ paddingTop: 72 }}>
      {/* Hero */}
      <section style={{
        background: '#272725', padding: '100px 6vw 80px',
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center',
      }}>
        <div>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#85A3A3', marginBottom: 16 }}>Our Story</p>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(48px, 6vw, 80px)', fontWeight: 300, color: '#FFF2A3', lineHeight: 1.05, marginBottom: 28 }}>
            Born from<br/><em style={{ fontWeight: 400 }}>the coast.</em>
          </h1>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: 'rgba(255,242,163,0.6)', lineHeight: 1.9, maxWidth: 440 }}>
            Ilha started on the coast of Brazil. Not in a studio. On the coast, where women don't get dressed for occasions. They get dressed for the feeling.
          </p>
        </div>
        <div style={{
          background: 'linear-gradient(135deg, #85A3A3, #2d4a4a)',
          height: 420, borderRadius: 2, overflow: 'hidden', position: 'relative',
        }}>
          <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80" alt="Coast" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.7, mixBlendMode: 'multiply' }} />
        </div>
        <style>{`@media(max-width:768px){section>div:last-child{display:none!important}}`}</style>
      </section>

      {/* Mission / Vision / Values */}
      <section style={{ padding: '80px 6vw', background: '#FFF2A3' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 40 }}>
          {[
            { label: 'Mission', text: 'To bring the freedom of Brazil\'s coastline into the everyday wardrobe of the Indian woman. Clothes that feel as good as they look.' },
            { label: 'Vision', text: 'To become the first resort wear brand that Indian women call their own. Not inspired by somewhere else. Born there, built here.' },
            { label: 'Values', text: 'Freedom, ease, and honesty. The freedom to dress for yourself and no one else. The ease of clothes that move the way you do.' },
          ].map(v => (
            <div key={v.label} style={{ borderTop: '2px solid #272725', paddingTop: 28 }}>
              <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 32, fontWeight: 400, color: '#272725', marginBottom: 16 }}>{v.label}</h3>
              <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#272725', opacity: 0.65, lineHeight: 1.85 }}>{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* The Ilha Woman */}
      <section style={{ padding: '80px 6vw', background: '#F5F0E8' }}>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#85A3A3', marginBottom: 12 }}>The Ilha Woman</p>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: 400, color: '#272725', marginBottom: 56 }}>She dresses for herself.</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32 }}>
          {[
            { name: 'Aanya', age: '26, Marketing Manager, Mumbai', desc: 'Lives for her weekends. Alibaug one month, Udaipur the next. She wants clothes that work at a beach bar at 4pm and a rooftop dinner at 9pm without changing.', bg: '#85A3A3' },
            { name: 'Rhea', age: '32, Founder, Bangalore', desc: 'Reads the brand story before the size chart. Her wardrobe is curated, not cluttered. She buys less, keeps longer, and has zero patience for brands that fake it.', bg: '#272725' },
          ].map(w => (
            <div key={w.name} style={{ background: w.bg, padding: '48px 36px' }}>
              <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 40, fontWeight: 400, color: '#FFF2A3', marginBottom: 8 }}>{w.name}</h3>
              <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,242,163,0.5)', marginBottom: 20 }}>{w.age}</p>
              <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: 'rgba(255,242,163,0.7)', lineHeight: 1.85 }}>{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 6vw', background: '#EEF5ED', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(32px, 4vw, 52px)', color: '#272725', marginBottom: 20 }}>Find your island.</h2>
        <button onClick={() => onNavigate('catalog')} style={{
          padding: '16px 48px', background: '#272725', color: '#FFF2A3',
          fontFamily: 'DM Sans, sans-serif', fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 500,
        }}>Shop the Collection</button>
      </section>
    </div>
  );
}
