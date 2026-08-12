// Product data — currently hardcoded, will be migrated to Firestore in Phase 2
// This is the single source of truth for all product data used across the site

export const collections = {
  "dianchi-x-polki": [
    { name: "Polki Orbital", slug: "polki-orbital", image: "/images/products/polki-orbital.jpg" },
    { name: "The Leaf of Light", slug: "leaf-of-light", image: "/images/products/leaf-of-light.jpg" },
    { name: "Whispering Monstera", slug: "whispering-monstera", image: "/images/products/whispering-monstera.jpg" },
    { name: "Moon Stone Halo Studs", slug: "moon-stone-halo-studs", image: "/images/products/moon-stone-halo-studs.jpg" },
    { name: "Cosmic Crush Earrings", slug: "cosmic-crush-earrings", image: "/images/products/cosmic-crush-earrings.jpg" },
    { name: "Sunspell Earrings", slug: "sunspell-earrings", image: "/images/products/sunspell-earrings.jpg" },
  ],
  "dianchi-x-titanium": [
    { name: "Aether Flame", slug: "aether-flame", image: "/images/products/aether-flame.jpg" },
    { name: "Blue Reverie", slug: "blue-reverie", image: "/images/products/blue-reverie.jpg" },
    { name: "Sonic Flare Ring", slug: "sonic-flare-ring", image: "/images/products/sonic-flare-ring.jpg" },
    { name: "Prism Oval Bracelet", slug: "prism-oval-bracelet", image: "/images/products/prism-oval-bracelet.jpg" },
    { name: "Blush & Azure Pendant", slug: "blush-azure-pendant", image: "/images/products/blush-azure-pendant.jpg" },
    { name: "Star Dust Bloom", slug: "star-dust-bloom", image: "/images/products/star-dust-bloom.jpg" },
    { name: "Seaform Muse Drops", slug: "seaform-muse-drops", image: "/images/products/seaform-muse-drops.jpg" },
    { name: "Blue Orchid Cocktail Ring", slug: "blue-orchid-cocktail-ring", image: "/images/products/blue-orchid-cocktail-ring.jpg" },
  ],
};

// Collection metadata for collection pages
export const collectionMeta = {
  "dianchi-x-polki": {
    title: "Dianchi X Polki",
    description: "An avant-garde exploration of raw diamond slices sculpted with polished accents.",
    pageTitle: "Dianchi X Polki Collection | DIANCHI",
    metaDescription: "Explore the Dianchi X Polki Collection. Raw diamond slices sculpted into modern, classic relics.",
  },
  "dianchi-x-titanium": {
    title: "Dianchi X Titanium",
    description: "Hand-crafted titanium and white diamonds representing the pinnacle of lightweight technical luxury.",
    pageTitle: "Dianchi X Titanium Collection | DIANCHI",
    metaDescription: "Explore the Dianchi X Titanium Collection. Lightweight grade-5 titanium and white diamonds representing technical luxury.",
  },
};

// Featured/trending products for the home page
export const featuredProducts = [
  collections["dianchi-x-polki"][0],   // Polki Orbital
  collections["dianchi-x-titanium"][0], // Aether Flame
  collections["dianchi-x-polki"][4],    // Cosmic Crush Earrings
  collections["dianchi-x-titanium"][7], // Blue Orchid Cocktail Ring
];
