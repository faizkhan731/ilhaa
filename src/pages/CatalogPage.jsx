import React, { useState } from 'react';

const allProducts = [
  { id: 1, name: 'Carioca Wrap Dress', price: 4800, category: 'Dresses', gender: 'Women', tag: 'New', colors: ['#272725','#85A3A3','#FFF2A3'], sizes: ['XS','S','M','L','XL'], img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80', bg: '#85A3A3' },
  { id: 2, name: 'Floripa Co-ord Set', price: 6200, category: 'Co-ords', gender: 'Women', tag: 'Bestseller', colors: ['#FFF2A3','#272725'], sizes: ['XS','S','M','L'], img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80', bg: '#FFF2A3' },
  { id: 3, name: 'Ipanema Linen Top', price: 2800, category: 'Tops', gender: 'Women', tag: null, colors: ['#EEF5ED','#272725','#85A3A3'], sizes: ['XS','S','M','L','XL'], img: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&q=80', bg: '#EEF5ED' },
  { id: 4, name: 'Bahia Wide Trousers', price: 3600, category: 'Bottoms', gender: 'Women', tag: 'New', colors: ['#272725','#85A3A3'], sizes: ['XS','S','M','L','XL'], img: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80', bg: '#d4c9b8' },
  { id: 5, name: 'Rio Kaftan', price: 5400, category: 'Resort Wear', gender: 'Women', tag: null, colors: ['#85A3A3','#FFF2A3'], sizes: ['S','M','L','XL'], img: 'https://images.unsplash.com/photo-1499939667766-4afceb292d05?w=600&q=80', bg: '#85A3A3' },
  { id: 6, name: 'Salvador Shirt Dress', price: 4200, category: 'Dresses', gender: 'Women', tag: 'Limited', colors: ['#FFF2A3','#272725'], sizes: ['XS','S','M','L'], img: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80', bg: '#c5d4c9' },
  { id: 7, name: 'The Tide Dress', price: 7800, category: 'Limited Edition', gender: 'Women', tag: 'Limited', colors: ['#272725'], sizes: ['XS','S','M','L'], img: 'https://images.unsplash.com/photo-1475180098004-ca77a66827be?w=600&q=80', bg: '#272725' },
  { id: 8, name: 'Coastal Noir Set', price: 9200, category: 'Limited Edition', gender: 'Women', tag: 'Limited', colors: ['#85A3A3'], sizes: ['S','M','L'], img: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80', bg: '#454530' },
  { id: 9, name: 'Barra Linen Shirt', price: 3200, category: 'Shirts', gender: 'Men', tag: 'New', colors: ['#FFF2A3','#EEF5ED','#272725'], sizes: ['S','M','L','XL','XXL'], img: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=600&q=80', bg: '#FFF2A3' },
  { id: 10, name: 'Copacabana Shorts', price: 2600, category: 'Shorts', gender: 'Men', tag: null, colors: ['#272725','#85A3A3','#EEF5ED'], sizes: ['S','M','L','XL'], img: 'https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=600&q=80', bg: '#EEF5ED' },
  { id: 11, name: 'Leblon Co-ord', price: 7400, category: 'Co-ords', gender: 'Men', tag: 'Bestseller', colors: ['#85A3A3','#272725'], sizes: ['S','M','L','XL'], img: 'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=600&q=80', bg: '#85A3A3' },
  { id: 12, name: 'Praia Linen Set', price: 6800, category: 'Linen Sets', gender: 'Men', tag: null, colors: ['#EEF5ED','#FFF2A3'], sizes: ['S','M','L','XL'], img: 'https://images.unsplash.com/photo-1506634572416-48cdfe530110?w=600&q=80', bg: '#d4c9b8' },
];

const categories = ['All', 'Dresses', 'Co-ords', 'Tops', 'Bottoms', 'Resort Wear', 'Limited Edition', 'Shirts', 'Shorts', 'Linen Sets'];
const genders = ['All', 'Women', 'Men'];
const sortOptions = ['Featured', 'Price: Low to High', 'Price: High to Low', 'Newest'];

export default function CatalogPage({ onNavigate }) {
  const [activeGender, setActiveGender] = useState('All');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Featured');
  const [wishlist, setWishlist] = useState([]);
  const [hoveredId, setHoveredId] = useState(null);

  const toggleWishlist = (id) => setWishlist(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id]);

  let filtered = allProducts
    .filter(p => activeGender === 'All' || p.gender === activeGender)
    .filter(p => activeCategory === 'All' || p.category === activeCategory);

  if (sortBy === 'Price: Low to High') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === 'Price: High to Low') filtered = [...filtered].sort((a, b) => b.price - a.price);

  return (
    <div style={{ paddingTop: 72 }}>
      {/* Header */}
      <section style={{ background: '#272725', padding: '60px 6vw 40px' }}>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#85A3A3', marginBottom: 12 }}>Collections</p>
        <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 300, color: '#FFF2A3', lineHeight: 1.1 }}>
          All Collections
        </h1>
      </section>

      {/* Filters */}
      <div style={{ background: '#F5F0E8', borderBottom: '1px solid rgba(39,39,37,0.08)', position: 'sticky', top: 72, zIndex: 100 }}>
        {/* Gender Tabs */}
        <div style={{ display: 'flex', padding: '0 6vw', borderBottom: '1px solid rgba(39,39,37,0.06)', overflowX: 'auto' }}>
          {genders.map(g => (
            <button key={g} onClick={() => setActiveGender(g)} style={{
              padding: '16px 24px', fontFamily: 'DM Sans, sans-serif', fontSize: 12,
              letterSpacing: '0.1em', textTransform: 'uppercase', color: activeGender === g ? '#272725' : 'rgba(39,39,37,0.4)',
              borderBottom: activeGender === g ? '2px solid #272725' : '2px solid transparent',
              transition: 'all 0.2s', whiteSpace: 'nowrap',
            }}>{g}</button>
          ))}
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, paddingRight: 0 }}>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{
              padding: '8px 12px', background: 'transparent', border: '1px solid rgba(39,39,37,0.2)',
              fontFamily: 'DM Sans, sans-serif', fontSize: 12, letterSpacing: '0.06em', color: '#272725',
              cursor: 'pointer', outline: 'none',
            }}>
              {sortOptions.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', gap: 8, padding: '12px 6vw', overflowX: 'auto' }}>
          {categories.map(c => (
            <button key={c} onClick={() => setActiveCategory(c)} style={{
              padding: '6px 18px', borderRadius: 100,
              background: activeCategory === c ? '#272725' : 'transparent',
              color: activeCategory === c ? '#FFF2A3' : '#272725',
              border: '1px solid rgba(39,39,37,0.25)',
              fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.08em',
              textTransform: 'uppercase', whiteSpace: 'nowrap', transition: 'all 0.2s',
            }}>{c}</button>
          ))}
        </div>
      </div>

      {/* Count */}
      <div style={{ padding: '16px 6vw', background: '#F5F0E8', borderBottom: '1px solid rgba(39,39,37,0.06)' }}>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: '#272725', opacity: 0.45, letterSpacing: '0.06em' }}>
          {filtered.length} pieces
        </p>
      </div>

      {/* Grid */}
      <section style={{ padding: '40px 6vw 80px', background: '#F5F0E8' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 28, color: '#272725', opacity: 0.4 }}>Nothing here yet.</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: 28,
          }}>
            {filtered.map(p => (
              <CatalogCard key={p.id} product={p} onNavigate={onNavigate}
                isWished={wishlist.includes(p.id)} onWish={() => toggleWishlist(p.id)}
                hovered={hoveredId === p.id}
                onHover={() => setHoveredId(p.id)}
                onLeave={() => setHoveredId(null)} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function CatalogCard({ product, onNavigate, isWished, onWish, hovered, onHover, onLeave }) {
  return (
    <div
      style={{ cursor: 'pointer', transition: 'transform 0.3s', transform: hovered ? 'translateY(-6px)' : 'none' }}
      onMouseEnter={onHover} onMouseLeave={onLeave}>
      <div style={{
        position: 'relative', background: product.bg,
        aspectRatio: '3/4', overflow: 'hidden',
      }} onClick={() => onNavigate('product')}>
        <img
          src={product.img} alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s', transform: hovered ? 'scale(1.05)' : 'scale(1)' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(39,39,37,0.08)' }} />

        {product.tag && (
          <span style={{
            position: 'absolute', top: 14, left: 14,
            background: product.tag === 'Limited' ? '#272725' : '#FFF2A3',
            color: product.tag === 'Limited' ? '#FFF2A3' : '#272725',
            fontFamily: 'DM Sans, sans-serif', fontSize: 10,
            letterSpacing: '0.1em', textTransform: 'uppercase', padding: '4px 12px',
          }}>{product.tag}</span>
        )}

        <button onClick={e => { e.stopPropagation(); onWish(); }} style={{
          position: 'absolute', top: 12, right: 12,
          width: 36, height: 36, borderRadius: '50%',
          background: 'rgba(255,255,255,0.9)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: isWished ? '#e63946' : '#272725', fontSize: 16,
          transition: 'all 0.2s', transform: isWished ? 'scale(1.15)' : 'scale(1)',
        }}>
          {isWished ? '♥' : '♡'}
        </button>

        {hovered && (
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            background: 'rgba(39,39,37,0.95)', padding: '12px 14px',
            display: 'flex', gap: 8, animation: 'slideUp 0.22s ease',
          }}>
            <button onClick={e => { e.stopPropagation(); onNavigate('product'); }} style={{
              flex: 1, padding: '10px', background: '#FFF2A3', color: '#272725',
              fontFamily: 'DM Sans, sans-serif', fontSize: 10,
              letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500,
            }}>Add to Cart</button>
            <button onClick={e => { e.stopPropagation(); onNavigate('product'); }} style={{
              padding: '10px 14px', background: 'transparent', color: '#FFF2A3',
              border: '1px solid rgba(255,242,163,0.4)',
              fontFamily: 'DM Sans, sans-serif', fontSize: 10, letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}>View</button>
          </div>
        )}
        <style>{`@keyframes slideUp { from{transform:translateY(100%);opacity:0} to{transform:translateY(0);opacity:1} }`}</style>
      </div>

      <div style={{ paddingTop: 14 }} onClick={() => onNavigate('product')}>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, color: '#85A3A3', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>{product.category}</p>
        <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 19, fontWeight: 500, color: '#272725', marginBottom: 6 }}>{product.name}</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 18, color: '#272725' }}>₹{product.price.toLocaleString()}</span>
          <div style={{ display: 'flex', gap: 4 }}>
            {product.colors.map(c => (
              <div key={c} style={{ width: 11, height: 11, borderRadius: '50%', background: c, border: '1px solid rgba(39,39,37,0.15)' }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
