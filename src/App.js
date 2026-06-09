import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [page, setPage] = useState('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  const handleNavigate = (dest) => {
    const map = {
      home: 'home', about: 'about', catalog: 'catalog',
      product: 'product', contact: 'contact', women: 'catalog',
      men: 'catalog', collections: 'catalog',
    };
    setPage(map[dest] || 'home');
  };

  const renderPage = () => {
    switch (page) {
      case 'about': return <AboutPage onNavigate={handleNavigate} />;
      case 'catalog': return <CatalogPage onNavigate={handleNavigate} />;
      case 'product': return <ProductPage onNavigate={handleNavigate} />;
      case 'contact': return <ContactPage />;
      default: return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar onNavigate={handleNavigate} currentPage={page} />
      <main style={{ flex: 1 }}>{renderPage()}</main>
      <Footer onNavigate={handleNavigate} />
      <GlobalResponsiveStyles />
    </div>
  );
}

function GlobalResponsiveStyles() {
  return (
    <style>{`
      /* ── Global Mobile Responsive ── */
      @media (max-width: 768px) {
        /* Story banner hide image col */
        .story-img-col { display: none !important; }

        /* All 2-col grids become 1-col */
        [style*="grid-template-columns: 1fr 1fr"] {
          grid-template-columns: 1fr !important;
        }
        [style*="gridTemplateColumns: 1fr 1fr"] {
          grid-template-columns: 1fr !important;
        }

        /* Contact form grid */
        .contact-grid {
          grid-template-columns: 1fr !important;
        }

        /* Product page thumbnail grid adjust */
        .thumb-grid {
          grid-template-columns: repeat(3, 1fr) !important;
        }

        /* Footer grid */
        footer [style*="gridTemplateColumns"] {
          grid-template-columns: 1fr 1fr !important;
        }
      }

      @media (max-width: 480px) {
        footer [style*="gridTemplateColumns"] {
          grid-template-columns: 1fr !important;
        }
      }

      /* Touch hover states for mobile */
      @media (hover: none) {
        button:active { opacity: 0.7; }
      }

      /* Prevent horizontal overflow */
      * { max-width: 100%; }
      body { overflow-x: hidden; }

      /* Smooth font rendering */
      body { -webkit-font-smoothing: antialiased; }
    `}</style>
  );
}
