'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import SearchModal from './SearchModal';

// Product data for mega-menus (names only, no prices — used for WhatsApp links)
const polkiProducts = [
  { id: 'polki-orbital', name: 'Polki Orbital' },
  { id: 'leaf-of-light', name: 'The Leaf of Light' },
  { id: 'whispering-monstera', name: 'Whispering Monstera' },
  { id: 'moon-stone-halo-studs', name: 'Moon Stone Halo Studs' },
  { id: 'cosmic-crush-earrings', name: 'Cosmic Crush Earrings' },
  { id: 'sunspell-earrings', name: 'Sunspell Earrings' },
];

const titaniumProducts = [
  { id: 'aether-flame', name: 'Aether Flame' },
  { id: 'blue-reverie', name: 'Blue Reverie' },
  { id: 'sonic-flare-ring', name: 'Sonic Flare Ring' },
  { id: 'prism-oval-bracelet', name: 'Prism Oval Bracelet' },
  { id: 'blush-azure-pendant', name: 'Blush & Azure Pendant' },
  { id: 'star-dust-bloom', name: 'Star Dust Bloom' },
  { id: 'seaform-muse-drops', name: 'Seaform Muse Drops' },
  { id: 'blue-orchid-cocktail-ring', name: 'Blue Orchid Cocktail Ring' },
];

const WHATSAPP_NUMBER = '918107030001';

function getWhatsAppUrl(productName) {
  const message = encodeURIComponent(`Hi, I'd like a quote for: ${productName}`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [polkiExpanded, setPolkiExpanded] = useState(false);
  const [titaniumExpanded, setTitaniumExpanded] = useState(false);

  // Determine active page from pathname
  const isHome = pathname === '/';
  const isPolki = pathname === '/collections/dianchi-x-polki';
  const isTitanium = pathname === '/collections/dianchi-x-titanium';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, []);

  // Lock body scroll when drawers are open
  useEffect(() => {
    if (mobileMenuOpen || searchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen, searchOpen]);

  // On collection pages, header starts with scrolled class (like original site)
  const headerScrolled = scrolled || isPolki || isTitanium;

  return (
    <>
      <header className={`site-header${headerScrolled ? ' scrolled' : ''}`} id="site-header">
        {/* Utility Bar */}
        <div className="utility-bar">
          <div className="utility-container">
            <span className="promo-text">BESPOKE CREATIONS · REQUEST A PRIVATE CONSULTATION</span>
            <div className="utility-right">
              <span className="region-info">WORLDWIDE</span>
            </div>
          </div>
        </div>

        <div className="header-container">
          {/* Left: Hamburger Icon (Mobile) */}
          <button className="menu-toggle-btn" onClick={() => setMobileMenuOpen(true)} aria-label="Open Navigation Menu">
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>

          {/* Center: Logo */}
          <div className="site-logo">
            <Link href="/" className="logo-link">
              <img 
                src="/images/logo/dianchi-logo-color.png" 
                alt="DIANCHI" 
                className="logo-img" 
              />
            </Link>
          </div>

          {/* Right: Search, Account Icons */}
          <div className="header-actions">
            <button className="action-btn" onClick={() => setSearchOpen(true)} aria-label="Open Search">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>

            <Link href="/account" className="action-btn account-link" aria-label="My Account">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </Link>
          </div>
        </div>

        {/* Primary Nav below logo (Desktop) */}
        <nav className="desktop-nav" id="desktop-nav">
          <ul className="nav-links">
            <li>
              <Link href="/" className={`nav-link-item${isHome ? ' active' : ''}`}>Home</Link>
            </li>

            {/* Collection A mega-menu */}
            <li className="has-mega-menu">
              <Link href="/collections/dianchi-x-polki" className={`nav-link-item${isPolki ? ' active' : ''}`}>Dianchi X Polki</Link>
              <div className="mega-menu">
                <div className="mega-menu-container">
                  <div className="mega-menu-column brand-column">
                    <span className="mega-menu-eyebrow">DIANCHI</span>
                    <h3>The Polki Collection</h3>
                    <p>An avant-garde exploration of raw diamond slices sculpted with polished accents.</p>
                    <Link href="/collections/dianchi-x-polki" className="mega-menu-cta">Discover Collection</Link>
                  </div>
                  <div className="mega-menu-column links-column">
                    <span className="mega-menu-title">Featured Creations</span>
                    <ul className="mega-product-links">
                      {polkiProducts.map((p) => (
                        <li key={p.id}>
                          <a href={getWhatsAppUrl(p.name)} target="_blank" rel="noopener noreferrer" className="mega-product-link">
                            {p.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mega-menu-column image-column">
                    <img src="/images/cat_earrings.png" alt="Polki Collection Preview" />
                  </div>
                </div>
              </div>
            </li>

            {/* Collection B mega-menu */}
            <li className="has-mega-menu">
              <Link href="/collections/dianchi-x-titanium" className={`nav-link-item${isTitanium ? ' active' : ''}`}>Dianchi X Titanium</Link>
              <div className="mega-menu">
                <div className="mega-menu-container">
                  <div className="mega-menu-column brand-column">
                    <span className="mega-menu-eyebrow">DIANCHI</span>
                    <h3>The Titanium Collection</h3>
                    <p>Hand-crafted titanium and white diamonds representing the pinnacle of lightweight technical luxury.</p>
                    <Link href="/collections/dianchi-x-titanium" className="mega-menu-cta">Discover Collection</Link>
                  </div>
                  <div className="mega-menu-column links-column-double">
                    <span className="mega-menu-title">Explore Creations</span>
                    <ul className="mega-product-links-grid">
                      {titaniumProducts.map((p) => (
                        <li key={p.id}>
                          <a href={getWhatsAppUrl(p.name)} target="_blank" rel="noopener noreferrer" className="mega-product-link">
                            {p.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mega-menu-column image-column">
                    <img src="/images/hero1.png" alt="Titanium Preview" />
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </nav>
      </header>

      {/* Mobile Side-out Menu Drawer */}
      <div className={`mobile-drawer-overlay${mobileMenuOpen ? ' active' : ''}`} onClick={() => setMobileMenuOpen(false)}></div>
      <div className={`mobile-menu-drawer${mobileMenuOpen ? ' active' : ''}`}>
        <div className="drawer-header">
          <span className="drawer-logo">DIANCHI</span>
          <button className="drawer-close-btn" onClick={() => setMobileMenuOpen(false)} aria-label="Close Menu">
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="drawer-body">
          <ul className="mobile-nav-links">
            <li><Link href="/" className={`mobile-nav-item${isHome ? ' active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Home</Link></li>
            
            <li className={`mobile-collapsible${polkiExpanded ? ' active' : ''}`}>
              <button className="mobile-collapsible-trigger" onClick={() => setPolkiExpanded(!polkiExpanded)}>
                Dianchi X Polki
                <svg className="chevron-icon" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
              <ul className="mobile-sub-menu">
                <li><Link href="/collections/dianchi-x-polki" style={{fontSize:'0.85rem',color:'var(--text-secondary)',display:'block',padding:'6px 0'}} onClick={() => setMobileMenuOpen(false)}>View Collection</Link></li>
                {polkiProducts.map((p) => (
                  <li key={p.id}>
                    <a href={getWhatsAppUrl(p.name)} target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)}>{p.name}</a>
                  </li>
                ))}
              </ul>
            </li>

            <li className={`mobile-collapsible${titaniumExpanded ? ' active' : ''}`}>
              <button className="mobile-collapsible-trigger" onClick={() => setTitaniumExpanded(!titaniumExpanded)}>
                Dianchi X Titanium
                <svg className="chevron-icon" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
              <ul className="mobile-sub-menu">
                <li><Link href="/collections/dianchi-x-titanium" style={{fontSize:'0.85rem',color:'var(--text-secondary)',display:'block',padding:'6px 0'}} onClick={() => setMobileMenuOpen(false)}>View Collection</Link></li>
                {titaniumProducts.map((p) => (
                  <li key={p.id}>
                    <a href={getWhatsAppUrl(p.name)} target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)}>{p.name}</a>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </div>
      </div>

      {/* Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
}
