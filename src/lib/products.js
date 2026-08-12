import { db } from './firebase';
import { collection, getDocs, query, where, limit } from 'firebase/firestore';

// Fetch all products
export async function getProducts() {
  try {
    const querySnapshot = await getDocs(collection(db, 'products'));
    const products = [];
    querySnapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
    });
    return products;
  } catch (error) {
    console.error('Error fetching products from Firestore:', error);
    return [];
  }
}

// Fetch products by collection slug
export async function getProductsByCollection(collectionSlug) {
  try {
    const q = query(
      collection(db, 'products'),
      where('collection', '==', collectionSlug)
    );
    const querySnapshot = await getDocs(q);
    const products = [];
    querySnapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
    });
    return products;
  } catch (error) {
    console.error(`Error fetching products for collection ${collectionSlug}:`, error);
    return [];
  }
}

// Fetch featured/trending products
export async function getFeaturedProducts() {
  try {
    const q = query(
      collection(db, 'products'),
      where('featured', '==', true),
      limit(4)
    );
    const querySnapshot = await getDocs(q);
    const products = [];
    querySnapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
    });
    return products;
  } catch (error) {
    console.error('Error fetching featured products:', error);
    return [];
  }
}
