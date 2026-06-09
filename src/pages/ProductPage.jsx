import React, { useState } from 'react';

const product = {
  id: 1, name: 'Carioca Wrap Dress', price: 4800, originalPrice: 6000,
  category: 'Dresses', gender: 'Women', tag: 'New',
  colors: [
    { name: 'Coastal Teal', hex: '#85A3A3' },
    { name: 'Near Black', hex: '#272725' },
    { name: 'Butter Yellow', hex: '#FFF2A3' },
  ],
  sizes: ['XS', 'S', 'M', 'L', 'XL'],
  images: [
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80',
    'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&q=80',
    'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80',
  ],
  description: 'The Carioca Wrap Dress draws from the ease of Brazilian coastline dressing. Cut in a fluid fabric that moves with you, it transitions effortlessly from beach bar to rooftop dinner.',
  features: ['100% Linen', 'Adjustable wrap tie', 'Midi length', 'Side slit', 'Hand wash cold'],
  fit: 'True to size. Model is 5\'7" wearing size S.',
};

const reviews = [
  { name: 'Aanya R.', rating: 5, text: 'Wore this to a beach wedding in Goa. Got stopped three times and asked where it was from. The fabric is everything.', date: 'March 2025' },
  { name: 'Priya M.', rating: 5, text: 'Bought in teal and just ordered in butter yellow. This dress makes you feel free.', date: 'February 2025' },
  { name: 'Kavya S.', rating: 4, text: 'Beautiful quality. The wrap is adjustable and stays in place all day. Slightly longer than expected but I love it.', date: 'January 2025' },
];

const similar = [
  { id: 6, name: 'Salvador Shirt Dress', price: 4200, bg: '#c5d4c9', img: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80' },
  { id: 7, name: 'The Tide Dress', price: 7800, bg: '#272725', img: 'https://images.unsplash.com/photo-1475180098004-ca77a66827be?w=600&q=80' },
  { id: 5, name: 'Rio Kaftan', price: 5400, bg: '#85A3A3', img: 'https://images.unsplash.com/photo-1499939667766-4afceb292d05?w=600&q=80' },
  { id: 2, name: 'Floripa Co-ord Set', price: 6200, bg: '#FFF2A3', img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80' },
];

export default function ProductPage({ onNavigate }) {
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [activeImg, setActiveImg] = useState(0);
  const [isWished, setIsWished] = useState(false);
  const [added, setAdded] = useState(false);
  const [openTab, setOpenTab] = useState('description');

  const handleAddToCart = () => {
    if (!selectedSize) return;
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div style={{ paddingTop: 72 }}>
      {/* Breadcrumb */}
      <div style={{ padding: '16px 6vw', background: '#F5F0E8', borderBottom: '1px solid rgba(39,39,37,0.06)' }}>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#272725', opacity: 0.45, letterSpacing: '0.06em' }}>
          <span onClick={() => onNavigate('home')} style={{ cursor: 'pointer' }}>Home</span>
          {' / '}
          <span onClick={() => onNavigate('catalog')} style={{ cursor: 'pointer' }}>Women</span>
          {' / '}
          <span style={{ opacity: 0.8 }}>Dresses</span>
        </p>
      </div>

      {/* Product Section */}
      <section style={{ padding: '40px 6vw 80px', background: '#F5F0E8', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60 }}>
        {/* Images */}
        <div>
          {/* Main Image */}
          <div style={{ background: '#d4c9b8', aspectRatio: '3/4', overflow: 'hidden', marginBottom: 12, position: 'relative' }}>
            <img src={product.images[activeImg]} alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            {product.tag && (
              <span style={{
                position: 'absolute', top: 16, left: 16,
                background: '#FFF2A3', color: '#272725',
                fontFamily: 'DM Sans, sans-serif', fontSize: 10, letterSpacing: '0.1em',
                textTransform: 'uppercase', padding: '4px 12px',
              }}>{product.tag}</span>
            )}
          </div>
          {/* Thumbnails */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            {product.images.map((img, i) => (
              <div key={i} onClick={() => setActiveImg(i)} style={{
                aspectRatio: '1/1', overflow: 'hidden', cursor: 'pointer',
                border: activeImg === i ? '2px solid #272725' : '2px solid transparent',
                transition: 'border-color 0.2s',
              }}>
                <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#85A3A3', marginBottom: 10 }}>{product.category}</p>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 400, color: '#272725', lineHeight: 1.15, marginBottom: 16 }}>{product.name}</h1>

          {/* Price */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 28, color: '#272725' }}>₹{product.price.toLocaleString()}</span>
            <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 16, color: '#272725', opacity: 0.35, textDecoration: 'line-through' }}>₹{product.originalPrice.toLocaleString()}</span>
          </div>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 28 }}>
            <div style={{ color: '#FFF2A3', background: '#272725', padding: '4px 10px', borderRadius: 2, fontFamily: 'DM Sans, sans-serif', fontSize: 12 }}>
              ★ 4.8
            </div>
            <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: '#272725', opacity: 0.5 }}>({reviews.length} reviews)</span>
          </div>

          {/* Color */}
          <div style={{ marginBottom: 24 }}>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#272725', opacity: 0.5, marginBottom: 10 }}>
              Colour — <span style={{ opacity: 1, color: '#272725' }}>{product.colors[selectedColor].name}</span>
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              {product.colors.map((c, i) => (
                <button key={i} onClick={() => setSelectedColor(i)} style={{
                  width: 32, height: 32, borderRadius: '50%', background: c.hex,
                  border: selectedColor === i ? '3px solid #272725' : '2px solid rgba(39,39,37,0.15)',
                  outline: selectedColor === i ? '2px solid transparent' : 'none',
                  boxShadow: selectedColor === i ? `0 0 0 2px ${c.hex}` : 'none',
                  transition: 'all 0.2s', cursor: 'pointer',
                }} />
              ))}
            </div>
          </div>

          {/* Size */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#272725', opacity: 0.5 }}>Size</p>
              <button style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#85A3A3', borderBottom: '1px solid #85A3A3' }}>Size Guide</button>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {product.sizes.map(s => (
                <button key={s} onClick={() => setSelectedSize(s)} style={{
                  width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: selectedSize === s ? '#272725' : 'transparent',
                  color: selectedSize === s ? '#FFF2A3' : '#272725',
                  border: '1px solid rgba(39,39,37,0.25)',
                  fontFamily: 'DM Sans, sans-serif', fontSize: 12, letterSpacing: '0.06em',
                  transition: 'all 0.2s', cursor: 'pointer',
                }}>{s}</button>
              ))}
            </div>
            {!selectedSize && <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#85A3A3', marginTop: 8 }}>Please select a size</p>}
          </div>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
            <button onClick={handleAddToCart} style={{
              flex: 2, minWidth: 200, padding: '16px',
              background: added ? '#85A3A3' : '#272725', color: '#FFF2A3',
              fontFamily: 'DM Sans, sans-serif', fontSize: 12,
              letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 500,
              transition: 'all 0.3s', opacity: selectedSize ? 1 : 0.5,
            }}>
              {added ? '✓ Added to Cart' : 'Add to Cart'}
            </button>
            <button onClick={() => setIsWished(!isWished)} style={{
              width: 52, height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '1px solid rgba(39,39,37,0.25)',
              color: isWished ? '#e63946' : '#272725', fontSize: 20,
              transition: 'all 0.2s', background: 'transparent',
            }}>
              {isWished ? '♥' : '♡'}
            </button>
          </div>

          <button style={{
            width: '100%', padding: '16px', background: '#FFF2A3', color: '#272725',
            fontFamily: 'DM Sans, sans-serif', fontSize: 12,
            letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 500,
            marginBottom: 24, border: '1px solid #FFF2A3',
          }}>Buy Now</button>

          {/* USPs */}
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 28, padding: '16px 0', borderTop: '1px solid rgba(39,39,37,0.08)', borderBottom: '1px solid rgba(39,39,37,0.08)' }}>
            {[['✦', 'Free Shipping above ₹2499'], ['↺', '15-day returns'], ['♻', 'Responsible fabric']].map(([icon, text]) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ color: '#85A3A3', fontSize: 14 }}>{icon}</span>
                <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#272725', opacity: 0.55 }}>{text}</span>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div>
            <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid rgba(39,39,37,0.1)', marginBottom: 20 }}>
              {['description', 'details', 'fit'].map(tab => (
                <button key={tab} onClick={() => setOpenTab(tab)} style={{
                  padding: '12px 20px', fontFamily: 'DM Sans, sans-serif', fontSize: 11,
                  letterSpacing: '0.1em', textTransform: 'uppercase', color: '#272725',
                  borderBottom: openTab === tab ? '2px solid #272725' : '2px solid transparent',
                  opacity: openTab === tab ? 1 : 0.4, transition: 'all 0.2s',
                }}>{tab}</button>
              ))}
            </div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13.5, color: '#272725', opacity: 0.7, lineHeight: 1.85 }}>
              {openTab === 'description' && <p>{product.description}</p>}
              {openTab === 'details' && (
                <ul style={{ paddingLeft: 16 }}>
                  {product.features.map(f => <li key={f} style={{ marginBottom: 6 }}>{f}</li>)}
                </ul>
              )}
              {openTab === 'fit' && <p>{product.fit}</p>}
            </div>
          </div>
        </div>
        <style>{`@media(max-width:768px){section{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* Reviews */}
      <section style={{ padding: '80px 6vw', background: '#EEF5ED' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#85A3A3', marginBottom: 8 }}>Reviews</p>
            <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 36, fontWeight: 400, color: '#272725' }}>What She Says.</h2>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 52, fontWeight: 400, color: '#272725', lineHeight: 1 }}>4.8</div>
            <div style={{ color: '#272725', fontSize: 16, letterSpacing: 2, margin: '4px 0' }}>★★★★★</div>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#272725', opacity: 0.4 }}>Based on {reviews.length} reviews</p>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
          {reviews.map((r, i) => (
            <div key={i} style={{ background: '#F5F0E8', padding: '28px 24px' }}>
              <div style={{ color: '#272725', fontSize: 14, letterSpacing: 2, marginBottom: 12 }}>{'★'.repeat(r.rating)}</div>
              <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 18, fontStyle: 'italic', color: '#272725', lineHeight: 1.7, marginBottom: 16 }}>"{r.text}"</p>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 500, color: '#272725' }}>{r.name}</span>
                <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#272725', opacity: 0.4 }}>{r.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Similar Products */}
      <section style={{ padding: '80px 6vw', background: '#F5F0E8' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 400, color: '#272725' }}>You May Also Like</h2>
          <button onClick={() => onNavigate('catalog')} style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#272725', borderBottom: '1px solid rgba(39,39,37,0.4)', paddingBottom: 2 }}>View All</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 20 }}>
          {similar.map(p => (
            <div key={p.id} onClick={() => onNavigate('product')} style={{ cursor: 'pointer' }}>
              <div style={{ background: p.bg, aspectRatio: '3/4', overflow: 'hidden', marginBottom: 12, position: 'relative' }}>
                <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                  onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                  onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
              </div>
              <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 18, color: '#272725', marginBottom: 4 }}>{p.name}</h3>
              <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 16, color: '#272725', opacity: 0.7 }}>₹{p.price.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
