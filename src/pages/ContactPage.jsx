import React, { useState } from 'react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = () => { setSent(true); };

  const inputStyle = {
    width: '100%', padding: '14px 16px',
    background: 'transparent', border: '1px solid rgba(39,39,37,0.2)',
    fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#272725',
    outline: 'none', marginBottom: 16, transition: 'border-color 0.2s',
    borderRadius: 0,
  };

  return (
    <div style={{ paddingTop: 72 }}>
      {/* Hero */}
      <section style={{ background: '#272725', padding: '80px 6vw 60px', textAlign: 'center' }}>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#85A3A3', marginBottom: 16 }}>Get in Touch</p>
        <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(48px, 6vw, 80px)', fontWeight: 300, color: '#FFF2A3', lineHeight: 1.1 }}>
          Say <em style={{ fontWeight: 400 }}>Hello.</em>
        </h1>
      </section>

      {/* Form + Info */}
      <section style={{ padding: '80px 6vw', background: '#F5F0E8', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60 }}>
        {/* Form */}
        <div>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 32, fontWeight: 400, color: '#272725', marginBottom: 32 }}>Send us a message</h2>
          {sent ? (
            <div style={{ padding: '40px', background: '#FFF2A3', textAlign: 'center' }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>✦</div>
              <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 28, color: '#272725', marginBottom: 8 }}>Message received.</h3>
              <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#272725', opacity: 0.6 }}>We'll get back to you soon. Unhurried, as always.</p>
            </div>
          ) : (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
                <input name="name" value={form.name} onChange={handle} placeholder="Your Name" style={{ ...inputStyle, marginRight: 8 }} />
                <input name="email" value={form.email} onChange={handle} placeholder="Your Email" style={{ ...inputStyle, marginLeft: 8 }} />
              </div>
              <input name="subject" value={form.subject} onChange={handle} placeholder="Subject" style={inputStyle} />
              <textarea name="message" value={form.message} onChange={handle} placeholder="Your message..." rows={6} style={{ ...inputStyle, resize: 'vertical' }} />
              <button onClick={submit} style={{
                padding: '16px 48px', background: '#272725', color: '#FFF2A3',
                fontFamily: 'DM Sans, sans-serif', fontSize: 12, letterSpacing: '0.14em',
                textTransform: 'uppercase', fontWeight: 500, width: '100%',
                transition: 'background 0.3s',
              }}
              onMouseEnter={e => e.target.style.background = '#85A3A3'}
              onMouseLeave={e => e.target.style.background = '#272725'}>
                Send Message
              </button>
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 32, fontWeight: 400, color: '#272725', marginBottom: 32 }}>Find us</h2>
          {[
            { label: 'Email', value: 'hello@ilha.in' },
            { label: 'Phone', value: '+91 98765 43210' },
            { label: 'Hours', value: 'Mon – Sat, 10am – 6pm IST' },
            { label: 'Instagram', value: '@ilha.wear' },
          ].map(i => (
            <div key={i.label} style={{ borderBottom: '1px solid rgba(39,39,37,0.1)', paddingBottom: 20, marginBottom: 20 }}>
              <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#85A3A3', marginBottom: 6 }}>{i.label}</p>
              <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, color: '#272725' }}>{i.value}</p>
            </div>
          ))}

          {/* Quote */}
          <div style={{ background: '#272725', padding: '32px', marginTop: 32 }}>
            <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 20, fontStyle: 'italic', color: '#FFF2A3', lineHeight: 1.6 }}>
              "Questions about sizing, styling, or just want to talk about the coast? We're here."
            </p>
          </div>
        </div>
        <style>{`@media(max-width:768px){section{grid-template-columns:1fr!important}}`}</style>
      </section>
    </div>
  );
}
