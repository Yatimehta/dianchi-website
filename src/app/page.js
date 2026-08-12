'use client';

import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { getFeaturedProducts } from '@/lib/products';
import { useEffect, useState } from 'react';

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFeatured() {
      const fetched = await getFeaturedProducts();
      setFeatured(fetched);
      setLoading(false);
    }
    loadFeatured();
  }, []);

  return (
    <>
      {/* Hidden Carousel (Kept to prevent any CSS issues) */}
      <div id="hero-carousel" style={{ display: 'none' }}>
        <div className="carousel-slide active"></div>
        <div className="carousel-slide"></div>
        <div className="carousel-slide"></div>
      </div>

      {/* Luxury Split Hero Section */}
      <section className="luxury-hero">
        <div className="hero-grid">
          <div className="hero-info-col">
            <div className="hero-info-inner">
              <span className="hero-eyebrow">DIANCHI HAUTE JOAILLERIE</span>
              <h1 className="hero-title">Modern Relics of Permanent Beauty</h1>
              <p className="hero-subtitle">Exquisitely crafted slices of raw Polki diamonds and lightweight grade-5 titanium sculpted to endure generations.</p>
              <div className="hero-actions-row">
                <Link href="/collections/dianchi-x-polki" className="btn-luxury-filled">Explore Polki</Link>
                <Link href="/collections/dianchi-x-titanium" className="btn-outline-dark">Explore Titanium</Link>
              </div>
            </div>
          </div>
          <div className="hero-image-col">
            <div className="hero-image-container">
              <video playsInline autoPlay muted loop preload="auto" poster="/images/hero1.png" className="hero-video-bg">
                <source src="/images/hero-video.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Category Grid Section */}
      <section className="category-tiles-section">
        <div className="category-grid">
          {/* Tile 1: Dianchi X Polki */}
          <Link href="/collections/dianchi-x-polki" className="category-card">
            <div className="category-image-container">
              <img src="/images/cat_earrings.png" alt="Dianchi X Polki Collection" className="category-image" />
            </div>
            <div className="category-overlay-content">
              <span className="category-label">DIANCHI X POLKI</span>
            </div>
          </Link>

          {/* Tile 2: Dianchi X Titanium */}
          <Link href="/collections/dianchi-x-titanium" className="category-card">
            <div className="category-image-container">
              <img src="/images/hero1.png" alt="Dianchi X Titanium Collection" className="category-image" />
            </div>
            <div className="category-overlay-content">
              <span className="category-label">DIANCHI X TITANIUM</span>
            </div>
          </Link>

          {/* Tile 3: Earrings */}
          <Link href="/collections/dianchi-x-polki" className="category-card">
            <div className="category-image-container">
              <img src="/images/products/sunspell-earrings.jpg" alt="Explore Earrings" className="category-image" />
            </div>
            <div className="category-overlay-content">
              <span className="category-label">EARRINGS</span>
            </div>
          </Link>

          {/* Tile 4: Necklaces */}
          <Link href="/collections/dianchi-x-titanium" className="category-card">
            <div className="category-image-container">
              <img src="/images/cat_necklaces.png" alt="Explore Necklaces" className="category-image" />
            </div>
            <div className="category-overlay-content">
              <span className="category-label">NECKLACES</span>
            </div>
          </Link>
        </div>
      </section>

      {/* Trust Bar Section */}
      <section className="trust-bar-section">
        <div className="trust-bar-container">
          <div className="trust-item">
            <svg className="trust-icon" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="6 3 18 3 22 9 12 22 2 9 6 3"></polygon>
              <path d="M11 3 L12 22 M13 3 L12 22 M2 9 L22 9"></path>
            </svg>
            <span className="trust-caption">FINE MATERIALS</span>
          </div>
          <div className="trust-item">
            <svg className="trust-icon" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
            <span className="trust-caption">WHATSAPP CONSULTATION</span>
          </div>
          <div className="trust-item">
            <svg className="trust-icon" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            </svg>
            <span className="trust-caption">BESPOKE CRAFTSMANSHIP</span>
          </div>
          <div className="trust-item">
            <svg className="trust-icon" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="2" y1="12" x2="22" y2="12"></line>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
            </svg>
            <span className="trust-caption">WORLDWIDE DELIVERY</span>
          </div>
        </div>
      </section>

      {/* Trending Product Grid Section */}
      <section className="trending-section">
        <div className="section-container">
          <h2 className="section-title">Trending Pieces</h2>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px 0', letterSpacing: '0.1em', fontSize: '0.85rem' }}>
              Loading Trending Pieces...
            </div>
          ) : (
            <div className="product-grid">
              {featured.map((product) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Full-Width Brand Heritage Section */}
      <section className="brand-story-section">
        <div className="brand-story-container">
          <span className="brand-eyebrow">DIANCHI ATELIER</span>
          <h2 className="brand-story-heading">Crafted To Last</h2>
          <p className="brand-story-copy">
            At the heart of Dianchi is an unyielding commitment to permanence. We blend high-grade space materials with timeless gemstone artistry, creating modern relics that balance lightness with eternal structure. Every facet is refined by master artisans to withstand the passage of time.
          </p>
          <Link href="/collections/dianchi-x-polki" className="brand-story-discover-btn">Discover Our Heritage</Link>
        </div>
      </section>

      {/* Featured Collection Banner */}
      <section className="featured-collection-banner" style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url('/images/story_bg.png')" }}>
        <div className="featured-banner-content">
          <span className="featured-eyebrow">DIANCHI TITANIUM</span>
          <h2 className="featured-heading">Light Sculpted In Gold</h2>
          <Link href="/collections/dianchi-x-titanium" className="featured-discover-link">Discover Collection</Link>
        </div>
      </section>

      {/* Full-Width Lifestyle Section */}
      <section className="lifestyle-section" style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.25)), url('/images/lifestyle_necklace.png')" }}>
        <div className="lifestyle-content">
          <span className="lifestyle-eyebrow">HIGH CREATIONS</span>
          <h2 className="lifestyle-title">Dianchi Collars</h2>
          <Link href="/collections/dianchi-x-titanium" className="lifestyle-discover-link">Explore Necklaces</Link>
        </div>
      </section>

      {/* Second Brand Story Section */}
      <section className="brand-story-section repeat-section">
        <div className="brand-story-container">
          <span className="brand-eyebrow">DIANCHI ATELIER</span>
          <h2 className="brand-story-heading">Grade-5 Space Metallurgy</h2>
          <p className="brand-story-copy">
            With generations of meticulous design heritage, Dianchi objects are sculpted as timeless architectural fragments. Made from rare grade-5 titanium and ethically sourced certified diamonds, our design represents the absolute peak of modern technical luxury.
          </p>
          <Link href="/collections/dianchi-x-titanium" className="brand-story-discover-btn">View Masterpieces</Link>
        </div>
      </section>
    </>
  );
}
