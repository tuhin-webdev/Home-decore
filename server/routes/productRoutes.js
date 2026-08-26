import express from 'express';
import { Product } from '../models/Product.js';
import { isDbConnected } from '../config/db.js';

const router = express.Router();

// Fallback seed catalog
let memoryProducts = [
  {
    customId: "prod-outdoor-1",
    id: "prod-outdoor-1",
    title: "Outdoor Lounge Chair",
    category: "outdoor",
    price: 580.00,
    oldPrice: 720.00,
    deliveryCharge: 35.00,
    deliveryTime: "3 Business Days",
    image: "/assets/outdoor_lounge.jpg",
    rating: 4.9,
    reviews: 1328,
    badge: "Best Seller",
    material: "Solid Teak & All-Weather Rattan",
    dimensions: '32"W x 34"D x 30"H',
    inStock: true,
    description: "Carefully engineered with all-weather synthetic rattan weave and water-repellent Sunbrella cushions. Built to elevate both indoor lounges and outdoor sun patios with supreme ergonomics."
  },
  {
    customId: "prod-couch-1",
    id: "prod-couch-1",
    title: "Modern Couches",
    category: "couches",
    price: 1250.00,
    oldPrice: 1500.00,
    deliveryCharge: 50.00,
    deliveryTime: "3 Business Days",
    image: "/assets/modern_couch.jpg",
    rating: 4.9,
    reviews: 2410,
    badge: "Featured Luxury",
    material: "Textured Linen Fabric & Solid Birch Frame",
    dimensions: '84"W x 36"D x 32"H',
    inStock: true,
    description: "Minimalist three-seater sofa crafted with multi-density foam layers, premium woven upholstery, and solid hardwood frame. Includes complementary plant stand styling pairing."
  },
  {
    customId: "prod-chair-1",
    id: "prod-chair-1",
    title: "Modern Chair",
    category: "chairs",
    price: 240.00,
    oldPrice: 310.00,
    deliveryCharge: 15.00,
    deliveryTime: "2-3 Business Days",
    image: "/assets/modern_chair.jpg",
    rating: 4.8,
    reviews: 890,
    badge: "Popular Pick",
    material: "Molded Matte Polypropylene & Black Steel",
    dimensions: '24"W x 23"D x 31"H',
    inStock: true,
    description: "Sculptural modern shell chair with organic contours and matte powder-coated steel legs. Ideal for contemporary dining spaces, home offices, or cozy accent nooks."
  },
  {
    customId: "prod-swing-1",
    id: "prod-swing-1",
    title: "Bamboo Swing Chairs",
    category: "chairs",
    price: 420.00,
    oldPrice: 530.00,
    deliveryCharge: 25.00,
    deliveryTime: "3-4 Business Days",
    image: "/assets/bamboo_swing.png",
    rating: 5.0,
    reviews: 672,
    badge: "Trending",
    material: "Natural Treated Wicker & Powder Coated Iron",
    dimensions: '38"W x 38"D x 78"H',
    inStock: true,
    description: "Bohemian teardrop wicker egg hanging chair with weather-treated rattan cage and plush cloud-soft tufted cushion with heavy-duty freestanding steel base."
  },
  {
    customId: "prod-light-1",
    id: "prod-light-1",
    title: "Hanging Light",
    category: "lighting",
    price: 180.00,
    oldPrice: 225.00,
    deliveryCharge: 10.00,
    deliveryTime: "2 Business Days",
    image: "/assets/hanging_light.png",
    rating: 4.8,
    reviews: 415,
    badge: "Eco Friendly",
    material: "Solid Walnut Wood & Brushed Brass",
    dimensions: '12" Diameter x 14"H',
    inStock: true,
    description: "Architectural Scandinavian pendant ceiling fixture turned from solid walnut wood with brushed brass fittings. Produces soft, warm ambient illumination for intimate dining."
  },
  {
    customId: "prod-rug-1",
    id: "prod-rug-1",
    title: "Hand-Braided Jute Area Rug",
    category: "decor",
    price: 195.00,
    oldPrice: 260.00,
    deliveryCharge: 15.00,
    deliveryTime: "2-3 Business Days",
    image: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=800&auto=format&fit=crop&q=80",
    rating: 4.9,
    reviews: 512,
    badge: "Organic Jute",
    material: "100% Sustainable Organic Natural Jute Fibers",
    dimensions: '6 ft x 9 ft (Rectangular) / 6 ft Round',
    inStock: true,
    description: "Handcrafted by master rug weavers using raw organic jute fibers. The chunky textured weave brings earthy warmth, natural durability, and a breezy coastal chic aesthetic to any room."
  },
  {
    customId: "prod-mat-1",
    id: "prod-mat-1",
    title: "Artisanal Woven Table Mat Set (6-Pack)",
    category: "decor",
    price: 65.00,
    oldPrice: 85.00,
    deliveryCharge: 5.00,
    deliveryTime: "2 Business Days",
    image: "https://images.unsplash.com/photo-1615865417491-9941019fbc00?w=800&auto=format&fit=crop&q=80",
    rating: 4.8,
    reviews: 320,
    badge: "Set of 6",
    material: "Natural Braided Rattan & Organic Jute Thread",
    dimensions: '15" Diameter (Set of 6 Placemats + Coasters)',
    inStock: true,
    description: "Heat-resistant, handcrafted bohemian table mats that protect dining tabletops against heat and scratches while infusing dining setups with organic texture."
  },
  {
    customId: "prod-vase-1",
    id: "prod-vase-1",
    title: "Nordic Sculptural Ceramic Vase",
    category: "decor",
    price: 89.00,
    oldPrice: 120.00,
    deliveryCharge: 8.00,
    deliveryTime: "2 Business Days",
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=800&auto=format&fit=crop&q=80",
    rating: 5.0,
    reviews: 440,
    badge: "Handmade",
    material: "Sandstone Glazed Terracotta & Ceramic",
    dimensions: '9"W x 4"D x 11"H',
    inStock: true,
    description: "Sculptural donut centerpiece vase crafted with a matte granular sandstone finish. Perfect for displaying pampas grass, fresh florals, or as a standalone architectural accent."
  },
  {
    customId: "prod-table-1",
    id: "prod-table-1",
    title: "Minimalist Solid Walnut Coffee Table",
    category: "tables",
    price: 480.00,
    oldPrice: 620.00,
    deliveryCharge: 30.00,
    deliveryTime: "3-4 Business Days",
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800&auto=format&fit=crop&q=80",
    rating: 4.9,
    reviews: 780,
    badge: "Solid Hardwood",
    material: "100% Kiln-Dried American Black Walnut",
    dimensions: '46"W x 22"D x 16"H',
    inStock: true,
    description: "Features organic rounded corners, sturdy cylindrical legs, and rich deep wood grain. Hand-rubbed with natural non-toxic oils for a silky tactile feel."
  },
  {
    customId: "prod-light-2",
    id: "prod-light-2",
    title: "Amber Fluted Glass Pendant Lamp",
    category: "lighting",
    price: 160.00,
    oldPrice: 210.00,
    deliveryCharge: 12.00,
    deliveryTime: "2 Business Days",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&auto=format&fit=crop&q=80",
    rating: 4.8,
    reviews: 195,
    badge: "Warm Glow",
    material: "Hand-Blown Ribbed Amber Glass & Matte Gold Brass",
    dimensions: '11" Diameter x 13"H',
    inStock: true,
    description: "Ribbed translucent amber glass that disperses gentle warm illumination across dining tables, breakfast nooks, or bedside reading areas."
  },
  {
    customId: "prod-pouf-1",
    id: "prod-pouf-1",
    title: "Cozy Bouclé Accent Ottoman Pouf",
    category: "decor",
    price: 145.00,
    oldPrice: 190.00,
    deliveryCharge: 10.00,
    deliveryTime: "2-3 Business Days",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&auto=format&fit=crop&q=80",
    rating: 4.9,
    reviews: 360,
    badge: "Cloud Soft",
    material: "Textured Cream Bouclé & High-Density Memory Foam",
    dimensions: '18"W x 18"D x 17"H',
    inStock: true,
    description: "Soft textured bouclé cube ottoman providing versatile extra seating, a comfortable footrest, or an understated luxury accent piece."
  }
];

// @route   GET /api/products
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;

    if (isDbConnected) {
      let query = {};
      if (category && category !== 'all') {
        if (category === 'custom') query.isCustom = true;
        else query.category = category;
      }
      if (search && search.trim() !== '') {
        query.$or = [
          { title: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
          { category: { $regex: search, $options: 'i' } }
        ];
      }

      let products = await Product.find(query).sort({ createdAt: -1 });
      if (products.length === 0 && !category && !search) {
        await Product.insertMany(memoryProducts);
        products = await Product.find().sort({ createdAt: -1 });
      }

      const formatted = products.map((p) => ({
        ...p.toObject(),
        id: p.customId || p._id.toString()
      }));

      return res.json({ success: true, count: formatted.length, source: 'mongodb', data: formatted });
    }

    // Fallback Memory filtering
    let results = [...memoryProducts];
    if (category && category !== 'all') {
      results = results.filter((p) => (category === 'custom' ? p.isCustom : p.category === category));
    }
    if (search && search.trim() !== '') {
      const q = search.toLowerCase();
      results = results.filter(
        (p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      );
    }

    res.json({ success: true, count: results.length, source: 'in-memory', data: results });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (isDbConnected) {
      let product = await Product.findOne({ $or: [{ customId: id }, { _id: id }] });
      if (!product) return res.status(404).json({ success: false, error: 'Product not found' });
      return res.json({ success: true, data: { ...product.toObject(), id: product.customId || product._id.toString() } });
    }

    const found = memoryProducts.find((p) => p.id === id || p.customId === id);
    if (!found) return res.status(404).json({ success: false, error: 'Product not found' });
    res.json({ success: true, data: found });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   POST /api/products
router.post('/', async (req, res) => {
  try {
    const {
      title,
      category,
      price,
      oldPrice,
      deliveryCharge,
      deliveryTime,
      image,
      cloudinaryPublicId,
      material,
      dimensions,
      description
    } = req.body;

    const customId = `prod-custom-${Date.now()}`;
    const productData = {
      customId,
      id: customId,
      title,
      category: category || 'decor',
      price: Number(price),
      oldPrice: oldPrice ? Number(oldPrice) : Number((price * 1.25).toFixed(2)),
      deliveryCharge: Number(deliveryCharge) || 0,
      deliveryTime: deliveryTime || '3 Business Days',
      image,
      cloudinaryPublicId,
      material: material || 'Handcrafted Luxury Materials',
      dimensions: dimensions || 'Standard Specs',
      description,
      badge: 'New Arrival',
      isCustom: true,
      inStock: true
    };

    if (isDbConnected) {
      const newProduct = new Product(productData);
      const saved = await newProduct.save();
      return res.status(201).json({
        success: true,
        message: 'Product saved to MongoDB',
        data: { ...saved.toObject(), id: saved.customId }
      });
    }

    memoryProducts.unshift(productData);
    res.status(201).json({
      success: true,
      message: 'Product saved in backend',
      data: productData
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

export default router;

