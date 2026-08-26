# Home-decore 🛋️✨

A modern, responsive luxury furniture & home decor e-commerce website built with pure HTML5, CSS3, and Vanilla JavaScript. Features high-definition product visual assets, real-time product detail modals, live delivery charge calculations, custom product creator, and an interactive shopping cart with checkout simulation.

![Hero Showcase](assets/hero_couch.jpg)

---

## 🌟 Key Features

- **🎨 High-Fidelity UI/UX**: Designed with a warm terracotta and luxury cream aesthetic matching modern furniture brand standards.
- **🔍 Interactive Product Modals**: Click any product or "Explore more" to view comprehensive product details:
  - Product price & discount calculations
  - Itemized delivery charge and estimated delivery time
  - Material specifications and dimensions
  - Dynamic quantity stepper with real-time total updates
- **📦 Custom "Add Product" Management**:
  - Modal form allowing users/admins to add custom furniture items (name, category, price, delivery fee, specs, description, image presets or custom URL).
  - Dynamically renders new arrivals into the catalog.
- **🛒 Full-Featured Cart Drawer**:
  - Slide-in shopping bag with live badge counter
  - Itemized subtotal and individual delivery charges breakdown
  - Promo code discounts (use code `LUXURY10` for 10% off)
  - Grand total calculation and cart persistence with `localStorage`
- **💳 Simulated Checkout Flow**:
  - Shipping address and delivery confirmation
  - Payment method selection (Credit/Debit card, Apple Pay, Cash on Delivery)
  - Instant order receipt generation
- **⚡ Real-Time Search & Category Filters**:
  - Instant filtering across all collections (Chairs, Couches, Outdoor, Lighting, Custom)
- **📱 Fully Responsive**:
  - Optimized for desktop, tablet, and mobile screens.

---

## 📁 Project Structure

```
├── index.html        # Main semantic markup with all modals and sections
├── styles.css        # Responsive stylesheet, CSS variables, and layout
├── app.js            # Catalog data, cart logic, delivery calculations & modals
├── README.md         # Documentation
└── assets/           # Photorealistic furniture image assets
    ├── hero_couch.jpg
    ├── outdoor_lounge.jpg
    ├── modern_couch.jpg
    ├── modern_chair.jpg
    ├── bamboo_swing.png
    ├── hanging_light.png
    └── about_us_room.png
```

---

## 🚀 Getting Started

Simply open `index.html` in any modern web browser or serve using VS Code Live Server / standard HTTP server.

```bash
# Using Node.js http-server (optional)
npx http-server .
```

---

## 📄 License

MIT License. Designed & Developed by [tuhin-webdev](https://github.com/tuhin-webdev).

