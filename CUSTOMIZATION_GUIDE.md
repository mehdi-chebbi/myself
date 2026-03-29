# ☕ Coffee Shop Website - Customization Guide

## 🎉 Your website is now fully customizable via ONE file!

To create a new demo for a coffee shop, **you only need to edit**:  
**`src/config/shop-config.ts`**

---

## 📝 Quick Start Guide

### Step 1: Update Basic Info
```typescript
export const shopConfig = {
  name: "Coffee Shop Name",           // Change this
  tagline: "Since 2020",              // Change this
  description: "Your description...", // Change this
  // ...
}
```

### Step 2: Update Images
```typescript
images: {
  logo: "URL_TO_LOGO_IMAGE",
  hero: "URL_TO_HERO_IMAGE",
  about: {
    1: "URL_TO_IMAGE_1",
    2: "URL_TO_IMAGE_2",
    3: "URL_TO_IMAGE_3",
  },
}
```

### Step 3: Update Menu
```typescript
menuItems: [
  {
    name: "Item Name",
    description: "Item description",
    price: "10 DT",
    category: "category-id",
  },
  // Add more items...
]
```

### Step 4: Update Locations
```typescript
locations: [
  {
    name: "Location Name",
    address: "Full address",
    phone: "Phone number",
    coordinates: "", // Optional
  },
]
```

### Step 5: Change Colors (Optional)
```typescript
colors: {
  primary: "#d4a373",        // Main accent color
  primarySecondary: "#c8955a", // Secondary accent
  background: "#080604",      // Background color
  text: "#f0e6d3",             // Main text color
  textMuted: "rgba(240,230,211,0.7)",
  border: "rgba(200,149,90,0.15)",
}
```

---

## 🎨 Full Configuration Options

### 1. **Basic Info**
- `name` - Coffee shop name
- `tagline` - Short slogan (e.g., "Since 2015")
- `description` - About section paragraph 1
- `secondaryDescription` - About section paragraph 2
- `arabicSlogan` - Optional Arabic text

### 2. **SEO & Metadata**
- `seo.title` - Page title for search engines
- `seo.description` - Meta description
- `seo.url` - Website URL

### 3. **Locations**
Add as many locations as needed:
```typescript
locations: [
  {
    name: "Location Name",
    address: "Full address",
    phone: "Phone number",
    coordinates: "lat,lng", // Optional for maps
  },
]
```

### 4. **Contact Info**
```typescript
contact: {
  email: "email@example.com",     // Optional
  whatsapp: "+1234567890",        // Optional
  instagram: "@handle",            // Optional
  facebook: "https://...",         // Optional
  tiktok: "@handle",               // Optional
}
```

### 5. **Opening Hours** (Optional)
```typescript
openingHours: {
  enabled: true,  // Set to true to show
  hours: [
    { days: "Monday - Friday", hours: "7:00 - 23:00" },
    { days: "Saturday - Sunday", hours: "8:00 - 00:00" },
  ],
}
```

### 6. **Menu Categories**
Customize category labels:
```typescript
menuCategories: [
  { id: "all", label: "Tout" },
  { id: "breakfast", label: "Breakfast" },
  { id: "coffee", label: "Coffee" },
  // Add more categories...
]
```

**Important**: The `id` in `menuCategories` must match the `category` field in `menuItems`.

### 7. **Menu Items**
```typescript
menuItems: [
  {
    name: "Item Name",
    description: "Description",
    price: "10 DT",  // Or any currency
    category: "category-id",  // Must match category id above
  },
]
```

### 8. **Colors**
Completely change the website's look:
```typescript
colors: {
  primary: "#d4a373",           // Buttons, highlights, active states
  primarySecondary: "#c8955a",  // Gradients, accents
  background: "#080604",         // Page background
  text: "#f0e6d3",                // Main text
  textMuted: "rgba(240,230,211,0.7)",  // Secondary text
  border: "rgba(200,149,90,0.15)",     // Borders
}
```

### 9. **UI Settings**
Show/hide sections:
```typescript
ui: {
  defaultMenuCategory: "breakfast",  // Default category shown
  showAboutSection: true,
  showMenuSection: true,
  showLocationsSection: true,
  showContactSection: true,
  showQuoteSection: true,
  showTickerStrip: true,
  tickerText: "Coffee · Breakfast · Lounge ·",
}
```

### 10. **Hero Ring Text**
```typescript
heroRingText: "YOUR SHOP NAME · LOCATION · SINCE 2020 · ",
```

---

## 🚀 Creating a New Demo (Workflow)

### Option A: Duplicate & Edit (Recommended for Multiple Demos)
```bash
# 1. Copy the entire project folder
cp -r project coffee-shop-demo-1

# 2. Edit only the config file
nano coffee-shop-demo-1/src/config/shop-config.ts

# 3. Deploy or preview
cd coffee-shop-demo-1 && bun run dev
```

### Option B: Use Git Branches
```bash
# 1. Create a new branch for each demo
git checkout -b demo/coffee-shop-1

# 2. Edit shop-config.ts
nano src/config/shop-config.ts

# 3. Commit and deploy
git add src/config/shop-config.ts
git commit -m "Demo: Coffee Shop 1"
git push
```

### Option C: Quick Edit (For One-Off Demos)
Just edit `src/config/shop-config.ts`, deploy, show to client, then revert:
```bash
# Edit config
nano src/config/shop-config.ts

# Deploy/show to client

# Revert when done
git checkout src/config/shop-config.ts
```

---

## 🎯 Tips for Better Demos

### 1. **Color Themes**
Try these popular color combinations:

**Warm & Cozy**
```typescript
colors: {
  primary: "#e67e22",
  primarySecondary: "#d35400",
  background: "#1a1a1a",
  text: "#f5f5f5",
}
```

**Cool & Modern**
```typescript
colors: {
  primary: "#3498db",
  primarySecondary: "#2980b9",
  background: "#0f172a",
  text: "#f1f5f9",
}
```

**Elegant Gold**
```typescript
colors: {
  primary: "#d4a373",
  primarySecondary: "#c8955a",
  background: "#0a0a0a",
  text: "#fafafa",
}
```

### 2. **Image Tips**
- **Logo**: Square image (512x512) with transparent background
- **Hero**: Wide image (1920x1080 or similar), good lighting
- **About**: Square images (500x500) showing interior, food, ambiance

### 3. **Menu Organization**
- Keep descriptions short and appetizing
- Group similar items together
- Use consistent pricing format

### 4. **Location Details**
- Include full address for Google Maps
- Make sure phone number is clickable (format: `+XXXXXXXXXX`)
- Add coordinates if you want precise map links

---

## 📦 Deployment Options

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build and deploy
netlify deploy --prod
```

### Local Preview
```bash
# Install dependencies
bun install

# Run development server
bun run dev
```

Then share the preview link with your client!

---

## ✅ Pre-Demo Checklist

Before showing a demo to a client:
- [ ] Update shop name and tagline
- [ ] Replace all images (logo, hero, about)
- [ ] Customize menu items with actual offerings
- [ ] Update locations and phone numbers
- [ ] Set correct colors to match their branding
- [ ] Test all links (phone, maps, social media)
- [ ] Check mobile view (most important!)
- [ ] Verify all sections display correctly

---

## 🎉 That's It!

You now have a **fully customizable coffee shop website** that you can create in **minutes** by editing just one file!

**Key Benefits:**
- ✅ Edit ONE file to customize everything
- ✅ No code knowledge needed
- ✅ Fast demo creation (5-10 minutes)
- ✅ Professional, modern design
- ✅ Mobile-first responsive
- ✅ Easy to scale

---

## 💡 Need Help?

If you have any issues or questions:
1. Check the config file - all options are documented
2. Make sure your image URLs are accessible
3. Verify category IDs match between `menuCategories` and `menuItems`
4. Test locally before deploying

Good luck with your side hustle! 🚀☕
