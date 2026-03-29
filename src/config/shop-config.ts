/**
 * COFFEE SHOP CONFIGURATION FILE
 * 
 * 📝 EDIT THIS FILE ONLY to customize the website for a new coffee shop!
 * 
 * Everything below can be customized:
 * - Shop name, tagline, description
 * - Menu items and categories
 * - Locations and contact info
 * - Colors and styling
 * - Images
 * - Social media links
 */

export const shopConfig = {
  // ============================================
  // BASIC INFO
  // ============================================
  name: "MySelf Lounge",
  tagline: "Depuis 2025",
  description: "Depuis 2025, MySelf Lounge vous accueille pour une expérience culinaire unique où une cuisine exceptionnelle rencontre une ambiance raffinée. Notre équipe passionnée prépare chaque plat avec soin, créant des moments qui marquent les mémoires.",
  secondaryDescription: "Que vous veniez pour un dîner intime, un déjeuner détente entre amis, ou une célébration spéciale, MySelf Lounge est votre destination pour des saveurs inoubliables et une hospitalité chaleureuse.",
  
  // Arabic slogan (optional - delete if not needed)
  arabicSlogan: "",

  // ============================================
  // SEO & METADATA
  // ============================================
  seo: {
    title: "MySelf Lounge | Restaurant & Lounge à Tunis",
    description: "Bienvenue à MySelf Lounge - Votre destination pour une expérience gastronomique exceptionnelle à Tunis. Restaurant raffiné, ambiance lounge et saveurs inoubliables depuis 2025.",
    url: "https://myself-lounge.tn",
  },

  // ============================================
  // LOCATIONS
  // ============================================
  locations: [
    {
      name: "Tunis",
      address: "Rue Cheikh Mohamed Enneifer, Tunis",
      phone: "26 183 078",
      coordinates: "36.862444, 10.268944", // Used for embedded map
    },
  ],

  // ============================================
  // CONTACT INFO
  // ============================================
  contact: {
    email: "", // Optional
    whatsapp: "+21626183078", // Optional: WhatsApp number with country code
    instagram: "myself__lounge", // Optional: Instagram handle (without @ if included in URL)
    facebook: "https://www.facebook.com/p/Myself-lounge-61579120502072/", // Optional: Facebook page URL
    tiktok: "", // Optional: TikTok handle
  },

  // ============================================
  // OPENING HOURS (optional)
  // ============================================
  openingHours: {
    enabled: false, // Set to true to show opening hours section
    hours: [
      { days: "Lundi - Vendredi", hours: "7:00 - 23:00" },
      { days: "Samedi - Dimanche", hours: "8:00 - 00:00" },
    ],
  },

  // ============================================
  // MENU ITEMS
  // ============================================
  // Categories: these will be used for filter buttons
  // You can add/remove categories as needed
  menuCategories: [
    { id: "all", label: "Tout" },
    { id: "entrees", label: "Entrées" },
    { id: "plats", label: "Plats Principaux" },
    { id: "desserts", label: "Desserts" },
    { id: "cafes", label: "Cafés" },
    { id: "jus", label: "Jus" },
    { id: "cocktails", label: "Cocktails" },
  ],

  // Menu items - add as many as you want
  menuItems: [
    // ─── ENTRÉES ───
    {
      name: "Salade César",
      description: "Laitue romaine, parmesan, croûtons, sauce césar maison",
      price: "25 DT",
      category: "entrees",
    },
    {
      name: "Bruschetta Italienne",
      description: "Pain grillé, tomates fraîches, basilic, huile d'olive",
      price: "22 DT",
      category: "entrees",
    },
    {
      name: " Carpaccio de Bœuf",
      description: "Bœuf finement tranché, roquette, parmesan, citron",
      price: "35 DT",
      category: "entrees",
    },
    {
      name: "Soupe du Jour",
      description: "Soupe fraîche du chef",
      price: "15 DT",
      category: "entrees",
    },
    {
      name: "Assiette de Fromages",
      description: "Sélection de fromages français, confiture, noix, pain",
      price: "32 DT",
      category: "entrees",
    },

    // ─── PLATS PRINCIPAUX ───
    {
      name: "Poulet Rôti & Riz",
      description: "Filets de poulet grillés, riz parfumé, salade verte",
      price: "45 DT",
      category: "plats",
    },
    {
      name: "Entrecôte Grillée",
      description: "Bœuf grillé, sauce au choix, légumes de saison, pommes de terre",
      price: "65 DT",
      category: "plats",
    },
    {
      name: "Saumon Poêlé",
      description: "Filet de saumon, sauce citronnée, riz sauvage, asperges",
      price: "58 DT",
      category: "plats",
    },
    {
      name: "Pasta Carbonara",
      description: "Spaghetti, guanciale, œuf, pecorino romano, poivre noir",
      price: "38 DT",
      category: "plats",
    },
    {
      name: "Burger Gourmand",
      description: "Bœuf, cheddar, bacon, oignons caramélisés, sauce maison, frites",
      price: "42 DT",
      category: "plats",
    },
    {
      name: "Risotto Champignons",
      description: "Riz arborio, champignons sauvages, parmesan, truffe",
      price: "48 DT",
      category: "plats",
    },
    {
      name: "Tagliatelles aux Fruits de Mer",
      description: "Pâtes fraîches, fruits de mer, sauce tomate, ail, persil",
      price: "52 DT",
      category: "plats",
    },
    {
      name: "Dorade Grillée",
      description: "Poisson entier grillé, légumes rôtis, huile d'olive",
      price: "55 DT",
      category: "plats",
    },

    // ─── DESSERTS ───
    {
      name: "Tiramisu Maison",
      description: "Café, mascarpone, cacao, biscuits à la cuillère",
      price: "22 DT",
      category: "desserts",
    },
    {
      name: "Fondant Chocolat",
      description: "Chocolat fondant, glace vanille, coulis de fruits rouges",
      price: "24 DT",
      category: "desserts",
    },
    {
      name: "Crème Brûlée",
      description: "Crème vanille, sucre caramélisé",
      price: "18 DT",
      category: "desserts",
    },
    {
      name: "Panna Cotta",
      description: "Crème à l'italienne, coulis de fruits rouges",
      price: "20 DT",
      category: "desserts",
    },
    {
      name: "Assiette de Pâtisseries",
      description: "Sélection de pâtisseries du chef",
      price: "28 DT",
      category: "desserts",
    },

    // ─── CAFÉS ───
    {
      name: "Espresso",
      description: "Café espresso pur",
      price: "6 DT",
      category: "cafes",
    },
    {
      name: "Cappuccino",
      description: "Espresso, lait mousseux",
      price: "8.5 DT",
      category: "cafes",
    },
    {
      name: "Café Latte",
      description: "Espresso, lait chaud",
      price: "7.5 DT",
      category: "cafes",
    },
    {
      name: "Mocha",
      description: "Espresso, chocolat, lait",
      price: "10 DT",
      category: "cafes",
    },
    {
      name: "Café Turc",
      description: "Café turc traditionnel",
      price: "7 DT",
      category: "cafes",
    },

    // ─── JUS ───
    {
      name: "Jus d'Orange",
      description: "Oranges pressées fraîches",
      price: "12 DT",
      category: "jus",
    },
    {
      name: "Jus de Citron",
      description: "Citron frais",
      price: "10 DT",
      category: "jus",
    },
    {
      name: "Jus de Fraise",
      description: "Fraises fraîches",
      price: "14 DT",
      category: "jus",
    },
    {
      name: "Lemon Mint",
      description: "Citron, menthe fraîche",
      price: "16 DT",
      category: "jus",
    },
    {
      name: "Jus de Saison",
      description: "Jus de fruits de saison",
      price: "15 DT",
      category: "jus",
    },

    // ─── COCKTAILS ───
    {
      name: "Mojito Classic",
      description: "Rhum blanc, menthe, citron vert, eau gazeuse",
      price: "22 DT",
      category: "cocktails",
    },
    {
      name: "Mojito Fruits Rouges",
      description: "Rhum, fruits rouges, menthe, citron",
      price: "24 DT",
      category: "cocktails",
    },
    {
      name: "Piña Colada",
      description: "Rhum, ananas, lait de coco",
      price: "25 DT",
      category: "cocktails",
    },
    {
      name: "Mojito Sans Alcool",
      description: "Menthe, citron, eau gazeuse",
      price: "15 DT",
      category: "cocktails",
    },
    {
      name: "Virgin Piña Colada",
      description: "Ananas, lait de coco, glace",
      price: "18 DT",
      category: "cocktails",
    },
  ],

  // ============================================
  // IMAGES
  // ============================================
  images: {
    // Main logo (shown in header and favicon)
    logo: "https://i.ibb.co/cXFP0WjM/618641157-17869428309536186-9045501111713510858-n.jpg",
    
    // Hero section background image
    hero: "https://i.ibb.co/sdGZwKC8/Capture-d-cran-2026-03-29-110150.png",
    
    // About section images (shown in the grid)
    about: {
      1: "https://i.ibb.co/LzCTxJqB/574016101-17860055307536186-6862932453728387920-n.jpg",
      2: "https://i.ibb.co/C5MQJCxx/539537656-17851414629536186-7180390251308375188-n.jpg",
      3: "https://i.ibb.co/vy3CFhh/626290186-17872290375536186-6966770484308033497-n.jpg",
    },
  },

  // ============================================
  // COLORS & STYLING
  // ============================================
  // You can completely change the look by adjusting these colors
  colors: {
    // Primary color (used for highlights, buttons, active states)
    primary: "#d4a373",
    // Secondary primary color (gradients, accents)
    primarySecondary: "#c8955a",
    // Background color
    background: "#080604",
    // Text color
    text: "#f0e6d3",
    // Muted text color
    textMuted: "rgba(240,230,211,0.7)",
    // Border color
    border: "rgba(200,149,90,0.15)",
  },

  // ============================================
  // UI SETTINGS
  // ============================================
  ui: {
    // Default menu category to show on page load
    defaultMenuCategory: "plats",
    
    // Show/hide sections
    showAboutSection: true,
    showMenuSection: true,
    showLocationsSection: true,
    showContactSection: true,
    showQuoteSection: true,
    showTickerStrip: true,
    
    // Ticker strip text (scrolling text)
    tickerText: "Restaurant Gastronomique · Ambiance Lounge · Saveurs Exquises ·",
  },

  // ============================================
  // ADVANCED (optional customization)
  // ============================================
  // Rotating ring text in hero section
  heroRingText: "MYSELF LOUNGE · TUNIS · RESTAURANT & LOUNGE · EST. 2025 · ",
  
  // Footer text (if you want to add a footer)
  footer: {
    enabled: false,
    text: "© 2025 MySelf Lounge. All rights reserved.",
  },
};

// Type definitions for TypeScript
export type MenuItem = {
  name: string;
  description: string;
  price: string;
  category: string;
};

export type Location = {
  name: string;
  address: string;
  phone: string;
  coordinates?: string;
};

export type MenuCategory = {
  id: string;
  label: string;
};
