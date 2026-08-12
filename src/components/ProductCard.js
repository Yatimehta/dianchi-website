'use client';

const WHATSAPP_NUMBER = '918107030001';

export default function ProductCard({ product }) {
  const message = encodeURIComponent(`Hi, I'd like a quote for: ${product.name}`);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  return (
    <div className="product-card">
      <div className="product-card-image-wrapper">
        <img src={product.image} alt={product.name} className="product-card-image" />
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-luxury"
        >
          Request a Quote
        </a>
      </div>
      <div className="product-card-info">
        <h3 className="product-card-title">{product.name}</h3>
      </div>
    </div>
  );
}
