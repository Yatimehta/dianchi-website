const fs = require('fs');
const path = require('path');
const { initializeApp } = require('firebase/app');
const { getFirestore, collection, doc, setDoc } = require('firebase/firestore');

// Simple manual parser for .env.local to avoid adding dotenv dependency
const envPath = path.join(__dirname, '../.env.local');
const envFileContent = fs.readFileSync(envPath, 'utf8');
const env = {};
envFileContent.split('\n').forEach(line => {
  const parts = line.split('=');
  if (parts.length >= 2) {
    const key = parts[0].trim();
    const value = parts.slice(1).join('=').trim();
    env[key] = value;
  }
});

const firebaseConfig = {
  apiKey: env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Seeding products data
const products = [
  // Dianchi X Polki
  { name: "Polki Orbital", slug: "polki-orbital", price: 7800, image: "/images/products/polki-orbital.jpg", collection: "dianchi-x-polki", category: "earrings", featured: true },
  { name: "The Leaf of Light", slug: "leaf-of-light", price: 7800, image: "/images/products/leaf-of-light.jpg", collection: "dianchi-x-polki", category: "earrings", featured: false },
  { name: "Whispering Monstera", slug: "whispering-monstera", price: 7800, image: "/images/products/whispering-monstera.jpg", collection: "dianchi-x-polki", category: "earrings", featured: false },
  { name: "Moon Stone Halo Studs", slug: "moon-stone-halo-studs", price: 7800, image: "/images/products/moon-stone-halo-studs.jpg", collection: "dianchi-x-polki", category: "earrings", featured: false },
  { name: "Cosmic Crush Earrings", slug: "cosmic-crush-earrings", price: 7800, image: "/images/products/cosmic-crush-earrings.jpg", collection: "dianchi-x-polki", category: "earrings", featured: true },
  { name: "Sunspell Earrings", slug: "sunspell-earrings", price: 7800, image: "/images/products/sunspell-earrings.jpg", collection: "dianchi-x-polki", category: "earrings", featured: false },
  
  // Dianchi X Titanium
  { name: "Aether Flame", slug: "aether-flame", price: 12500, image: "/images/products/aether-flame.jpg", collection: "dianchi-x-titanium", category: "rings", featured: true },
  { name: "Blue Reverie", slug: "blue-reverie", price: 12500, image: "/images/products/blue-reverie.jpg", collection: "dianchi-x-titanium", category: "necklaces", featured: false },
  { name: "Sonic Flare Ring", slug: "sonic-flare-ring", price: 12500, image: "/images/products/sonic-flare-ring.jpg", collection: "dianchi-x-titanium", category: "rings", featured: false },
  { name: "Prism Oval Bracelet", slug: "prism-oval-bracelet", price: 12500, image: "/images/products/prism-oval-bracelet.jpg", collection: "dianchi-x-titanium", category: "bracelets", featured: false },
  { name: "Blush & Azure Pendant", slug: "blush-azure-pendant", price: 12500, image: "/images/products/blush-azure-pendant.jpg", collection: "dianchi-x-titanium", category: "necklaces", featured: false },
  { name: "Star Dust Bloom", slug: "star-dust-bloom", price: 12500, image: "/images/products/star-dust-bloom.jpg", collection: "dianchi-x-titanium", category: "necklaces", featured: false },
  { name: "Seaform Muse Drops", slug: "seaform-muse-drops", price: 12500, image: "/images/products/seaform-muse-drops.jpg", collection: "dianchi-x-titanium", category: "earrings", featured: false },
  { name: "Blue Orchid Cocktail Ring", slug: "blue-orchid-cocktail-ring", price: 12500, image: "/images/products/blue-orchid-cocktail-ring.jpg", collection: "dianchi-x-titanium", category: "rings", featured: true }
];

async function seed() {
  console.log("Initializing Firebase app...");
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);
  const productsCollection = collection(db, "products");

  console.log("Seeding products...");
  for (const product of products) {
    const productDoc = doc(productsCollection, product.slug);
    await setDoc(productDoc, {
      ...product,
      createdAt: new Date().toISOString(),
      inStock: true
    });
    console.log(`Successfully seeded product: ${product.name}`);
  }
  console.log("All products seeded successfully!");
  process.exit(0);
}

seed().catch(err => {
  console.error("Error seeding products:", err);
  process.exit(1);
});
