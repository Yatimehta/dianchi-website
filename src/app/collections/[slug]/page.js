'use client';

import { useEffect, useState } from 'react';
import { notFound } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { collectionMeta } from '@/lib/productData';
import { getProductsByCollection } from '@/lib/products';

export default function CollectionPage({ params }) {
  const { slug } = params;
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const meta = collectionMeta[slug];

  useEffect(() => {
    async function fetchCollectionProducts() {
      if (meta) {
        const fetched = await getProductsByCollection(slug);
        setProducts(fetched);
      }
      setLoading(false);
    }
    fetchCollectionProducts();
  }, [slug, meta]);

  if (!meta) {
    notFound();
  }

  return (
    <div className="collection-page-main">
      <section className="collection-header-section">
        <div className="collection-header-container">
          <span className="collection-eyebrow">DIANCHI CREATIONS</span>
          <h1 className="collection-title">{meta.title}</h1>
          <p className="collection-desc">{meta.description}</p>
        </div>
      </section>

      <section className="collection-grid-section">
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', letterSpacing: '0.1em', fontSize: '0.85rem' }}>
            Loading Products...
          </div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
