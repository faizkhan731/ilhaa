import React, { useEffect, useRef, useState } from 'react';

const products = [
  { id: 1, name: 'Carioca Wrap Dress', price: 4800, category: 'Dresses', tag: 'New', img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80', bg: '#85A3A3' },
  { id: 2, name: 'Floripa Co-ord Set', price: 6200, category: 'Co-ords', tag: 'Bestseller', img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80', bg: '#FFF2A3' },
  { id: 3, name: 'Ipanema Linen Top', price: 2800, category: 'Tops', tag: null, img: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&q=80', bg: '#EEF5ED' },
  { id: 4, name: 'Bahia Wide Trousers', price: 3600, category: 'Bottoms', tag: 'New', img: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80', bg: '#d4c9b8' },
  { id: 5, name: 'Rio Kaftan', price: 5400, category: 'Resort Wear', tag: null, img: 'https://images.unsplash.com/photo-1499939667766-4afceb292d05?w=600&q=80', bg: '#85A3A3' },
  { id: 6, name: 'Salvador Shirt Dress', price: 4200, category: 'Dresses', tag: 'Limited', img: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80', bg: '#c5d4c9' },
  { id: 7, name: 'The Tide Dress', price: 7800, category: 'Limited', tag: 'Limited', img: 'https://images.unsplash.com/photo-1475180098004-ca77a66827be?w=600&q=80', bg: '#272725' },
  { id: 8, name: 'Coastal Noir Set', price: 9200, category: 'Limited', tag: 'Limited', img: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80', bg: '#454530' },
];

const limitedEdition = [
  { id: 7, name: 'The Tide Dress', price: 7800, story: 'Only 30 pieces. Each one numbered.', img: 'https://images.unsplash.com/photo-1475180098004-ca77a66827be?w=800&q=80', bg: '#272725' },
  { id: 8, name: 'Coastal Noir Set', price: 9200, story: 'Hand-dyed in small batches.', img: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80', bg: '#3a4a45' },
];

const instagramPosts = [
  { id: 1, caption: 'The feeling you pack but never unpack.', likes: 1243, img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80' },
  { id: 2, caption: 'She dresses for the feeling.', likes: 987, img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&q=80' },
  { id: 3, caption: 'Your island. Wherever you are.', likes: 2104, img: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=400&q=80' },
  { id: 4, caption: 'Born from the sea.', likes: 765, img: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=400&q=80' },
  { id: 5, caption: 'Wear the feeling.', likes: 1567, img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80' },
  { id: 6, caption: 'Unhurried. Always.', likes: 892, img: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&q=80' },
];

export default function HomePage({ onNavigate }) {
  const [wishlist, setWishlist] = useState([]);
  const heroRef = useRef(null);
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    setHeroLoaded(true);
    const el = heroRef.current;
    if (!el) return;
    const handleScroll = () => {
      if (window.innerWidth > 768) el.style.transform = `translateY(${window.scrollY * 0.25}px)`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleWishlist = (id) => {
    setWishlist(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id]);
  };

  return (
    <div>
      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section style={{ position: 'relative', height: '100vh', minHeight: 600, overflow: 'hidden', background: '#1a2e2e', display: 'flex', alignItems: 'flex-end' }}>
        <div ref={heroRef} style={{ position: 'absolute', inset: '-10%', willChange: 'transform' }}>
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=85"
            alt="Coast"
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.45) saturate(0.8)' }}
          />
          {/* Grain */}
          <div style={{ position: 'absolute', inset: 0, backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")", opacity: 0.6, mixBlendMode: 'overlay' }} />
          {/* Gradient overlay */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(26,46,46,0.9) 0%, rgba(26,46,46,0.3) 50%, transparent 100%)' }} />
        </div>

        {/* Floating marks */}
        {[{ top: '18%', left: '8%', size: 70, delay: '0s' }, { top: '55%', right: '10%', size: 110, delay: '2s' }, { bottom: '25%', left: '28%', size: 45, delay: '1s' }].map((pos, i) => (
          <div key={i} style={{ position: 'absolute', ...pos, opacity: 0.08, animation: `floatSlow ${6 + i}s ease-in-out infinite alternate`, animationDelay: pos.delay, zIndex: 1 }}>
            <FlowerSVG size={pos.size} color="#FFF2A3" />
          </div>
        ))}

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 2, padding: '0 6vw 8vh', maxWidth: 860, opacity: heroLoaded ? 1 : 0, transition: 'opacity 0.8s ease 0.3s' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,242,163,0.12)', border: '1px solid rgba(255,242,163,0.25)', padding: '6px 16px', borderRadius: 100, marginBottom: 24 }}>
            <FlowerSVG size={11} color="#FFF2A3" />
            <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#FFF2A3', opacity: 0.85 }}>Summer 2025 Collection</span>
          </div>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(56px, 9vw, 128px)', fontWeight: 300, lineHeight: 0.93, color: '#FFF2A3', letterSpacing: '-0.03em', marginBottom: 28 }}>
            Wear<br/><em style={{ fontStyle: 'italic', fontWeight: 400 }}>the feeling.</em>
          </h1>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 'clamp(14px, 1.4vw, 17px)', color: 'rgba(255,242,163,0.6)', lineHeight: 1.8, maxWidth: 460, marginBottom: 44, fontWeight: 300 }}>
            Resort wear for the woman who doesn't need a resort to feel like she's arrived.
          </p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <button onClick={() => onNavigate('catalog')} style={{ padding: '15px 38px', background: '#FFF2A3', color: '#272725', fontFamily: 'DM Sans, sans-serif', fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 500, transition: 'all 0.3s', border: '1px solid #FFF2A3' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#FFF2A3'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#FFF2A3'; e.currentTarget.style.color = '#272725'; }}>
              Shop Now
            </button>
            <button onClick={() => onNavigate('about')} style={{ padding: '15px 38px', background: 'transparent', color: '#FFF2A3', fontFamily: 'DM Sans, sans-serif', fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 400, border: '1px solid rgba(255,242,163,0.35)', transition: 'border-color 0.3s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#FFF2A3'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,242,163,0.35)'}>
              Our Story
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: 'absolute', bottom: 28, right: '6vw', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, zIndex: 2 }}>
          <div style={{ width: 1, height: 56, background: 'rgba(255,242,163,0.3)', animation: 'scrollLine 2s ease-in-out infinite' }} />
          <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 9, color: 'rgba(255,242,163,0.4)', letterSpacing: '0.12em', textTransform: 'uppercase', writingMode: 'vertical-rl' }}>Scroll</span>
        </div>

        <style>{`
          @keyframes floatSlow { from{transform:translateY(0) rotate(0deg)} to{transform:translateY(-14px) rotate(4deg)} }
          @keyframes scrollLine { 0%,100%{opacity:0.25;transform:scaleY(1)} 50%{opacity:0.7;transform:scaleY(1.15)} }
          @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
          @keyframes slideUp { from{transform:translateY(100%);opacity:0} to{transform:translateY(0);opacity:1} }
        `}</style>
      </section>

      {/* ── MARQUEE ───────────────────────────────────────────────────── */}
      <div style={{ background: '#272725', padding: '13px 0', overflow: 'hidden', borderTop: '1px solid rgba(255,242,163,0.07)' }}>
        <div style={{ display: 'flex', animation: 'marquee 22s linear infinite', whiteSpace: 'nowrap' }}>
          {[...Array(4)].map((_, i) => (
            <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 28 }}>
              {['Wear the Feeling', 'Born from Brazil', 'Rooted in India', 'Your Island Awaits', 'Resort Wear with Soul'].map(t => (
                <React.Fragment key={t}>
                  <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 15, fontStyle: 'italic', color: 'rgba(255,242,163,0.45)', paddingRight: 28, letterSpacing: '0.04em' }}>{t}</span>
                  <FlowerSVG size={9} color="#FFF2A3" opacity={0.25} />
                  <span style={{ paddingRight: 28 }} />
                </React.Fragment>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ── NEW COLLECTION ────────────────────────────────────────────── */}
      <section style={{ padding: 'clamp(60px,8vw,100px) 6vw', background: '#F5F0E8' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#85A3A3', marginBottom: 10 }}>New Arrivals</p>
            <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(34px, 5vw, 62px)', fontWeight: 400, lineHeight: 1.1, color: '#272725' }}>The Summer<br/><em>Collection.</em></h2>
          </div>
          <button onClick={() => onNavigate('catalog')} style={{ padding: '12px 30px', border: '1px solid #272725', fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#272725', background: 'transparent', transition: 'all 0.3s' }}
            onMouseEnter={e => { e.currentTarget.style.background = '#272725'; e.currentTarget.style.color = '#FFF2A3'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#272725'; }}>
            View All
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
          {products.slice(0, 6).map(p => (
            <ProductCard key={p.id} product={p} onNavigate={onNavigate} isWished={wishlist.includes(p.id)} onWish={() => toggleWishlist(p.id)} />
          ))}
        </div>
      </section>

      {/* ── STORY BANNER ──────────────────────────────────────────────── */}
      <section style={{ background: '#272725', padding: 'clamp(60px,8vw,100px) 6vw' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }}>
          <div>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#85A3A3', marginBottom: 18 }}>The Origin</p>
            <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(34px, 4vw, 56px)', fontWeight: 300, color: '#FFF2A3', lineHeight: 1.2, marginBottom: 24 }}>
              Started on the coast.<br/><em style={{ fontWeight: 400 }}>Never left.</em>
            </h2>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 14.5, color: 'rgba(255,242,163,0.52)', lineHeight: 1.9, maxWidth: 420, marginBottom: 32 }}>
              Ilha began on the coast of Brazil — where women don't get dressed for occasions. They get dressed for the feeling. We carried that belief across the ocean to India.
            </p>
            <button onClick={() => onNavigate('about')} style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#FFF2A3', borderBottom: '1px solid rgba(255,242,163,0.4)', paddingBottom: 4, background: 'transparent', transition: 'border-color 0.3s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#FFF2A3'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,242,163,0.4)'}>
              Read Our Story →
            </button>
          </div>
          <div style={{ position: 'relative', height: 460 }}>
            <div style={{ position: 'absolute', top: 0, right: 0, width: '83%', height: '73%', overflow: 'hidden', borderRadius: 2 }}>
              <img src="https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&q=80" alt="Coast" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.75) saturate(0.9)' }} />
            </div>
            <div style={{ position: 'absolute', bottom: 0, left: 0, width: '52%', background: '#FFF2A3', padding: '28px 24px', borderRadius: 2 }}>
              <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 20, fontStyle: 'italic', color: '#272725', lineHeight: 1.55 }}>"Your island. Wherever you are."</p>
            </div>
          </div>
        </div>
        <style>{`@media(max-width:768px){section>div[style*="grid"]{grid-template-columns:1fr!important;} section>div[style*="position: relative, height:460px"]{display:none!important}}`}</style>
      </section>

      {/* ── LIMITED EDITION ───────────────────────────────────────────── */}
      <section style={{ padding: 'clamp(60px,8vw,100px) 6vw', background: '#EEF5ED' }}>
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#85A3A3', marginBottom: 10 }}>Rare, Considered</p>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(34px, 5vw, 62px)', fontWeight: 400, color: '#272725' }}>Limited Edition</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 28 }}>
          {limitedEdition.map(p => (
            <div key={p.id} onClick={() => onNavigate('product')} style={{ cursor: 'pointer', position: 'relative', overflow: 'hidden', minHeight: 420 }}
              onMouseEnter={e => e.currentTarget.querySelector('.le-overlay').style.opacity = 1}
              onMouseLeave={e => e.currentTarget.querySelector('.le-overlay').style.opacity = 0}>
              <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0, filter: 'brightness(0.55) saturate(0.7)' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(39,39,37,0.9) 0%, rgba(39,39,37,0.2) 60%, transparent 100%)' }} />
              <div className="le-overlay" style={{ position: 'absolute', inset: 0, background: 'rgba(39,39,37,0.3)', opacity: 0, transition: 'opacity 0.3s' }} />
              <div style={{ position: 'relative', zIndex: 2, padding: '48px 36px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', minHeight: 420 }}>
                <span style={{ display: 'inline-block', padding: '4px 14px', border: '1px solid rgba(255,242,163,0.5)', fontFamily: 'DM Sans, sans-serif', fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#FFF2A3', marginBottom: 18, width: 'fit-content' }}>Limited</span>
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 38, fontWeight: 400, color: '#FFF2A3', lineHeight: 1.15, marginBottom: 10 }}>{p.name}</h3>
                <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: 'rgba(255,242,163,0.65)', marginBottom: 20 }}>{p.story}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 26, color: '#FFF2A3' }}>₹{p.price.toLocaleString()}</span>
                  <button style={{ padding: '11px 22px', background: '#FFF2A3', color: '#272725', fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500 }}>Shop Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── USPs ──────────────────────────────────────────────────────── */}
      <section style={{ padding: '60px 6vw', background: '#F5F0E8', borderTop: '1px solid rgba(39,39,37,0.06)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 36, textAlign: 'center' }}>
          {[
            { icon: '✦', title: 'Free Shipping', sub: 'On orders above ₹2499' },
            { icon: '↺', title: 'Easy Returns', sub: '15-day hassle-free returns' },
            { icon: '♻', title: 'Responsible Fabric', sub: 'Sustainably sourced' },
            { icon: '✿', title: 'Brazilian Origin', sub: 'Designed with coastal soul' },
          ].map(u => (
            <div key={u.title}>
              <div style={{ fontSize: 22, marginBottom: 10, color: '#85A3A3' }}>{u.icon}</div>
              <h4 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#272725', marginBottom: 5 }}>{u.title}</h4>
              <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: '#272725', opacity: 0.45, lineHeight: 1.6 }}>{u.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── INSTAGRAM ─────────────────────────────────────────────────── */}
      <section style={{ padding: 'clamp(60px,8vw,100px) 6vw', background: '#272725' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#85A3A3', marginBottom: 10 }}>@ilha.wear</p>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(30px, 4vw, 50px)', color: '#FFF2A3', fontWeight: 400 }}>The Feeling, Shared.</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 4 }}>
          {instagramPosts.map(post => (
            <div key={post.id} style={{ aspectRatio: '1/1', position: 'relative', overflow: 'hidden', cursor: 'pointer' }}
              onMouseEnter={e => { e.currentTarget.querySelector('.ig-overlay').style.opacity = 1; }}
              onMouseLeave={e => { e.currentTarget.querySelector('.ig-overlay').style.opacity = 0; }}>
              <img src={post.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                onMouseEnter={e => e.target.style.transform = 'scale(1.06)'}
                onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
              <div className="ig-overlay" style={{ position: 'absolute', inset: 0, background: 'rgba(39,39,37,0.78)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 18, opacity: 0, transition: 'opacity 0.3s' }}>
                <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 14, fontStyle: 'italic', color: '#FFF2A3', textAlign: 'center', lineHeight: 1.5, marginBottom: 8 }}>{post.caption}</p>
                <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(255,242,163,0.55)', letterSpacing: '0.08em' }}>♥ {post.likes.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 36 }}>
          <a href="https://instagram.com/ilha.wear" target="_blank" rel="noreferrer" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,242,163,0.55)', borderBottom: '1px solid rgba(255,242,163,0.25)', paddingBottom: 3 }}>Follow on Instagram →</a>
        </div>
      </section>

      {/* ── CONTACT STRIP ─────────────────────────────────────────────── */}
      <section style={{ padding: 'clamp(60px,7vw,80px) 6vw', background: '#FFF2A3', textAlign: 'center' }}>
        <FlowerSVG size={30} color="#85A3A3" opacity={0.55} />
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(30px, 4vw, 52px)', color: '#272725', fontWeight: 400, marginTop: 18, marginBottom: 14 }}>Say Hello.</h2>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#272725', opacity: 0.58, maxWidth: 380, margin: '0 auto 32px', lineHeight: 1.8 }}>Questions about sizing, styling, or just want to talk about the coast? We're here.</p>
        <button onClick={() => onNavigate('contact')} style={{ padding: '15px 44px', background: '#272725', color: '#FFF2A3', fontFamily: 'DM Sans, sans-serif', fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 500, transition: 'transform 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
          Get in Touch
        </button>
      </section>
    </div>
  );
}

function ProductCard({ product, onNavigate, isWished, onWish }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div style={{ cursor: 'pointer', transition: 'transform 0.3s', transform: hovered ? 'translateY(-5px)' : 'none' }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div style={{ position: 'relative', background: product.bg, aspectRatio: '3/4', overflow: 'hidden' }} onClick={() => onNavigate('product')}>
        <img src={product.img} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s', transform: hovered ? 'scale(1.06)' : 'scale(1)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(39,39,37,0.06)' }} />
        {product.tag && (
          <span style={{ position: 'absolute', top: 13, left: 13, background: product.tag === 'Limited' ? '#272725' : '#FFF2A3', color: product.tag === 'Limited' ? '#FFF2A3' : '#272725', fontFamily: 'DM Sans, sans-serif', fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '4px 11px' }}>{product.tag}</span>
        )}
        <button onClick={e => { e.stopPropagation(); onWish(); }} style={{ position: 'absolute', top: 11, right: 11, width: 34, height: 34, borderRadius: '50%', background: 'rgba(255,255,255,0.88)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: isWished ? '#e63946' : '#272725', fontSize: 15, transition: 'all 0.2s', transform: isWished ? 'scale(1.15)' : 'scale(1)' }}>
          {isWished ? '♥' : '♡'}
        </button>
        {hovered && (
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(39,39,37,0.95)', padding: '11px 12px', animation: 'slideUp 0.22s ease' }}>
            <button onClick={e => { e.stopPropagation(); onNavigate('product'); }} style={{ width: '100%', padding: '9px', background: '#FFF2A3', color: '#272725', fontFamily: 'DM Sans, sans-serif', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500 }}>Add to Cart</button>
          </div>
        )}
      </div>
      <div style={{ paddingTop: 13 }} onClick={() => onNavigate('product')}>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, color: '#85A3A3', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 3 }}>{product.category}</p>
        <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 18, fontWeight: 500, color: '#272725', marginBottom: 5 }}>{product.name}</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 17, color: '#272725' }}>₹{product.price.toLocaleString()}</span>
          <div style={{ display: 'flex', gap: 4 }}>
            {['#272725','#85A3A3','#FFF2A3'].map(c => <div key={c} style={{ width: 11, height: 11, borderRadius: '50%', background: c, border: '1px solid rgba(39,39,37,0.15)' }} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

function FlowerSVG({ size = 24, color = '#FFF2A3', opacity = 1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ opacity, display: 'inline-block' }}>
      <path d="M12 2C12 2 9 5.5 9 8.5C9 10.43 10.34 12 12 12C13.66 12 15 10.43 15 8.5C15 5.5 12 2 12 2Z" fill={color}/>
      <path d="M12 22C12 22 15 18.5 15 15.5C15 13.57 13.66 12 12 12C10.34 12 9 13.57 9 15.5C9 18.5 12 22 12 22Z" fill={color}/>
      <path d="M2 12C2 12 5.5 9 8.5 9C10.43 9 12 10.34 12 12C12 13.66 10.43 15 8.5 15C5.5 15 2 12 2 12Z" fill={color}/>
      <path d="M22 12C22 12 18.5 15 15.5 15C13.57 15 12 13.66 12 12C12 10.34 13.57 9 15.5 9C18.5 9 22 12 22 12Z" fill={color}/>
    </svg>
  );
}
