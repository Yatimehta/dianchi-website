'use client';

import { useEffect, useState } from 'react';
import { db, storage } from '@/lib/firebase';
import { collection, getDocs, doc, setDoc, deleteDoc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form states for adding new product
  const [name, setName] = useState('');
  const [category, setCategory] = useState('earrings');
  const [collectionName, setCollectionName] = useState('dianchi-x-polki');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [presetImage, setPresetImage] = useState('/images/products/polki-orbital.jpg');
  const [usePreset, setUsePreset] = useState(false);
  
  const [submitStatus, setSubmitStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'products'));
      const list = [];
      querySnapshot.forEach((doc) => {
        list.push({ id: doc.id, ...doc.data() });
      });
      // Sort alphabetically by name
      list.sort((a, b) => a.name.localeCompare(b.name));
      setProducts(list);
    } catch (err) {
      console.error('Error loading products list:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle image file selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setUsePreset(false);
    }
  };

  // Handle toggle stock status
  const handleToggleStock = async (product) => {
    const docRef = doc(db, 'products', product.id);
    const newStockStatus = !product.inStock;
    try {
      await updateDoc(docRef, { inStock: newStockStatus });
      setProducts(prev =>
        prev.map(p => (p.id === product.id ? { ...p, inStock: newStockStatus } : p))
      );
    } catch (err) {
      console.error('Error toggling product stock:', err);
    }
  };

  // Handle delete product
  const handleDeleteProduct = async (productId) => {
    if (!confirm('Are you sure you want to delete this creation from the catalog?')) return;
    try {
      await deleteDoc(doc(db, 'products', productId));
      setProducts(prev => prev.filter(p => p.id !== productId));
    } catch (err) {
      console.error('Error deleting product:', err);
    }
  };

  // Add new product
  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!name) {
      setSubmitStatus('Creation name is required.');
      return;
    }
    if (!imageFile && !usePreset) {
      setSubmitStatus('Please select an image file to upload or choose a preset image.');
      return;
    }

    setSubmitting(true);
    setSubmitStatus('Uploading image and saving creation...');

    const slug = name.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-');

    try {
      let imageUrl = presetImage;

      if (imageFile && !usePreset) {
        // Upload image to Firebase Storage
        const storageRef = ref(storage, `products/${slug}/${Date.now()}_${imageFile.name}`);
        const snapshot = await uploadBytes(storageRef, imageFile);
        imageUrl = await getDownloadURL(snapshot.ref);
      }

      const newProduct = {
        name,
        slug,
        category,
        collection: collectionName,
        image: imageUrl,
        inStock: true,
        featured: false,
        createdAt: new Date().toISOString()
      };

      await setDoc(doc(db, 'products', slug), newProduct);
      setSubmitStatus('Creation successfully added!');
      setName('');
      setImageFile(null);
      setImagePreview('');
      fetchProducts(); // Refresh list
    } catch (err) {
      console.error('Error adding product:', err);
      setSubmitStatus('Failed to add creation: ' + (err.message || err));
    } finally {
      setSubmitting(false);
      setTimeout(() => setSubmitStatus(''), 4000);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '40px' }}>
        <span className="collection-eyebrow">CATALOG DIRECTORY</span>
        <h1 className="collection-title" style={{ margin: '8px 0 0 0' }}>Manage Products</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2.2fr 1.8fr', gap: '48px' }} className="products-admin-grid">
        
        {/* Left Side: Product List */}
        <div>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: '400', marginBottom: '24px' }}>Active Catalog</h3>
          
          {loading ? (
            <p style={{ fontSize: '0.85rem' }}>Loading active products...</p>
          ) : products.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>No products found in the database.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {products.map((product) => (
                <div
                  key={product.id}
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    padding: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    borderRadius: '1px'
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{ width: '60px', height: '60px', objectFit: 'cover', backgroundColor: 'var(--bg-primary)' }}
                  />
                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: '0.75rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-primary)', marginBottom: '4px' }}>
                      {product.name}
                    </h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                      {product.collection === 'dianchi-x-polki' ? 'Polki' : 'Titanium'} | {product.category || 'Jewelry'}
                    </p>
                    <span style={{ fontSize: '0.65rem', padding: '2px 8px', backgroundColor: product.inStock ? '#e2f0d9' : '#f8d7da', color: product.inStock ? '#2b542c' : '#721c24', borderRadius: '2px' }}>
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                      onClick={() => handleToggleStock(product)}
                      style={{
                        fontSize: '0.65rem',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        padding: '6px 12px',
                        border: '1px solid var(--border-color)',
                        backgroundColor: 'var(--bg-primary)',
                        cursor: 'pointer'
                      }}
                    >
                      Toggle Stock
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(product.id)}
                      style={{
                        fontSize: '0.65rem',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        padding: '6px 12px',
                        backgroundColor: '#ff6b6b',
                        color: 'white',
                        cursor: 'pointer',
                        border: 'none'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Add Product Form */}
        <div>
          <div style={{
            backgroundColor: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            padding: '32px',
            borderRadius: '1px'
          }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: '400', marginBottom: '24px' }}>Add New Creation</h3>
            
            {submitStatus && (
              <div style={{
                fontSize: '0.8rem',
                backgroundColor: submitStatus.includes('successfully') ? '#e2f0d9' : '#fcf8e3',
                color: submitStatus.includes('successfully') ? '#2b542c' : '#c5a059',
                padding: '10px',
                marginBottom: '16px',
                textAlign: 'center',
                borderRadius: '2px'
              }}>
                {submitStatus}
              </div>
            )}

            <form onSubmit={handleAddProduct}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>Creation Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Whispering Orchid Ring"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    fontSize: '0.8rem',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-primary)',
                    outline: 'none'
                  }}
                />
              </div>

              <div style={{ marginBottom: '16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>Collection</label>
                  <select
                    value={collectionName}
                    onChange={(e) => setCollectionName(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px',
                      fontSize: '0.8rem',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--bg-primary)',
                      outline: 'none'
                    }}
                  >
                    <option value="dianchi-x-polki">Dianchi X Polki</option>
                    <option value="dianchi-x-titanium">Dianchi X Titanium</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px',
                      fontSize: '0.8rem',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--bg-primary)',
                      outline: 'none'
                    }}
                  >
                    <option value="earrings">Earrings</option>
                    <option value="necklaces">Necklaces</option>
                    <option value="rings">Rings</option>
                    <option value="bracelets">Bracelets</option>
                  </select>
                </div>
              </div>

              {/* Image Upload Section */}
              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', fontSize: '0.65rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>
                  Creation Image Upload
                </label>

                <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
                  <button
                    type="button"
                    onClick={() => setUsePreset(false)}
                    style={{
                      fontSize: '0.65rem',
                      fontWeight: '600',
                      padding: '6px 12px',
                      border: '1px solid var(--border-color)',
                      backgroundColor: !usePreset ? 'var(--text-primary)' : 'var(--bg-primary)',
                      color: !usePreset ? 'var(--bg-primary)' : 'var(--text-primary)',
                      cursor: 'pointer'
                    }}
                  >
                    Upload File
                  </button>
                  <button
                    type="button"
                    onClick={() => setUsePreset(true)}
                    style={{
                      fontSize: '0.65rem',
                      fontWeight: '600',
                      padding: '6px 12px',
                      border: '1px solid var(--border-color)',
                      backgroundColor: usePreset ? 'var(--text-primary)' : 'var(--bg-primary)',
                      color: usePreset ? 'var(--bg-primary)' : 'var(--text-primary)',
                      cursor: 'pointer'
                    }}
                  >
                    Use Preset Path
                  </button>
                </div>

                {!usePreset ? (
                  <div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      style={{
                        width: '100%',
                        padding: '8px',
                        fontSize: '0.75rem',
                        border: '1px solid var(--border-color)',
                        backgroundColor: 'var(--bg-primary)'
                      }}
                    />
                    {imagePreview && (
                      <div style={{ marginTop: '12px', textAlign: 'center' }}>
                        <img
                          src={imagePreview}
                          alt="Preview"
                          style={{ maxWidth: '100px', maxHeight: '100px', objectFit: 'cover', border: '1px solid var(--border-color)' }}
                        />
                        <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Image Preview</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <select
                    value={presetImage}
                    onChange={(e) => setPresetImage(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px',
                      fontSize: '0.8rem',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--bg-primary)',
                      outline: 'none'
                    }}
                  >
                    <option value="/images/products/polki-orbital.jpg">Polki Orbital Image</option>
                    <option value="/images/products/aether-flame.jpg">Aether Flame Image</option>
                    <option value="/images/products/sunspell-earrings.jpg">Sunspell Image</option>
                    <option value="/images/products/cosmic-crush-earrings.jpg">Cosmic Crush Image</option>
                    <option value="/images/cat_earrings.png">Category Earrings</option>
                    <option value="/images/cat_necklaces.png">Category Necklaces</option>
                  </select>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                style={{
                  width: '100%',
                  padding: '14px',
                  backgroundColor: 'var(--text-primary)',
                  color: 'var(--bg-primary)',
                  fontSize: '0.72rem',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  letterSpacing: '0.15em',
                  border: 'none',
                  cursor: 'pointer',
                  opacity: submitting ? 0.7 : 1
                }}
              >
                {submitting ? 'Adding...' : 'Add Creation'}
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
