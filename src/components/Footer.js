'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const [regionOpen, setRegionOpen] = useState(false);
  const [currentRegion, setCurrentRegion] = useState('UNITED STATES');

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setStatus('Subscribing...');
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await response.json();
      if (response.ok) {
        setStatus(data.message || 'Subscribed successfully!');
        setEmail('');
      } else {
        setStatus(data.error || 'Something went wrong.');
      }
    } catch (err) {
      setStatus('Failed to connect. Please try again.');
    }
    setTimeout(() => setStatus(''), 6000);
  };

  const handleRegionSelect = (region) => {
    setCurrentRegion(region);
    setRegionOpen(false);
  };

  return (
    <footer className="site-footer">
      <div className="footer-top-container">

        {/* Logo and Newsletter Column (Left) */}
        <div className="footer-column brand-column">
          <Link href="/" className="footer-logo">DIANCHI</Link>
          <p className="footer-desc">Crafted with precision, worn for eternity.</p>

          <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
            <label htmlFor="newsletter-email" className="sr-only">Sign up for our newsletter</label>
            <div className="input-wrapper">
              <input
                type="email"
                id="newsletter-email"
                placeholder="YOUR EMAIL ADDRESS"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="newsletter-submit-btn" aria-label="Subscribe to newsletter">
                SUBSCRIBE
              </button>
            </div>
            {status && <p className="newsletter-status">{status}</p>}
          </form>
        </div>

        {/* Collections Column */}
        <div className="footer-column">
          <h4 className="footer-column-heading">COLLECTIONS</h4>
          <ul className="footer-links">
            <li><Link href="/collections/dianchi-x-polki">Dianchi X Polki</Link></li>
            <li><Link href="/collections/dianchi-x-titanium">Dianchi X Titanium</Link></li>
            <li><Link href="/">All Creations</Link></li>
          </ul>
        </div>

        {/* Customer Care Column */}
        <div className="footer-column">
          <h4 className="footer-column-heading">CUSTOMER CARE</h4>
          <ul className="footer-links">
            <li><a href="#">Shipping &amp; Returns</a></li>
            <li><a href="#">Sizing Guide</a></li>
            <li><a href="#">Bespoke Atelier</a></li>
            <li><a href="#">Contact Concierge</a></li>
          </ul>
        </div>

        {/* Company Column */}
        <div className="footer-column">
          <h4 className="footer-column-heading">COMPANY</h4>
          <ul className="footer-links">
            <li><a href="#">Our Story</a></li>
            <li><a href="#">Sustainability</a></li>
            <li><a href="#">Atelier Locations</a></li>
          </ul>
        </div>

        {/* Social and Region Selector Column */}
        <div className="footer-column social-region-column">
          <h4 className="footer-column-heading">CONNECT</h4>
          <div className="social-links">
            <a href="#" className="social-icon" aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="#" className="social-icon" aria-label="Pinterest">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2C6.48 2 2 6.48 2 12c0 4.27 2.68 7.91 6.47 9.32-.08-.8-.16-2.03.03-2.9.18-.78 1.16-4.94 1.16-4.94s-.3-.59-.3-1.47c0-1.37.8-2.4 1.79-2.4.84 0 1.25.63 1.25 1.39 0 .85-.54 2.12-.82 3.3-.23.98.49 1.78 1.46 1.78 1.75 0 3.1-1.85 3.1-4.51 0-2.36-1.69-4-4.1-4-2.8 0-4.44 2.1-4.44 4.27 0 .85.33 1.76.73 2.25.08.1.09.18.06.29l-.27 1.12c-.04.18-.15.22-.34.13-1.27-.59-2.06-2.44-2.06-3.92 0-3.19 2.32-6.13 6.69-6.13 3.51 0 6.24 2.5 6.24 5.85 0 3.49-2.2 6.3-5.26 6.3-1.03 0-2-.53-2.33-1.16 0 0-.51 1.94-.63 2.41-.23.88-.85 1.98-1.27 2.66C10.07 21.75 11.02 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z"></path>
              </svg>
            </a>
          </div>

          <div className="region-selector-wrapper">
            <button
              className="region-selector-trigger"
              onClick={(e) => { e.stopPropagation(); setRegionOpen(!regionOpen); }}
            >
              SHOP IN: <span>{currentRegion}</span>
              <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>

            <div className={`region-dropdown${regionOpen ? ' active' : ''}`}>
              <ul>
                <li><button className="region-option" onClick={() => handleRegionSelect('UNITED STATES')}>UNITED STATES (USD)</button></li>
                <li><button className="region-option" onClick={() => handleRegionSelect('UNITED KINGDOM')}>UNITED KINGDOM (GBP)</button></li>
                <li><button className="region-option" onClick={() => handleRegionSelect('JAPAN')}>JAPAN (JPY)</button></li>
                <li><button className="region-option" onClick={() => handleRegionSelect('FRANCE')}>FRANCE (EUR)</button></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom Line */}
      <div className="footer-bottom">
        <p className="copyright-line">&copy; 2026 DIANCHI FINE JEWELRY. ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  );
}
