import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    customId: {
      type: String,
      unique: true,
      sparse: true
    },
    title: {
      type: String,
      required: [true, 'Product title is required'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['outdoor', 'couches', 'chairs', 'tables', 'lighting', 'decor', 'custom'],
      default: 'decor'
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
      min: 0
    },
    oldPrice: {
      type: Number,
      default: 0
    },
    deliveryCharge: {
      type: Number,
      default: 0,
      min: 0
    },
    deliveryTime: {
      type: String,
      default: '3 Business Days'
    },
    image: {
      type: String,
      required: [true, 'Product image URL is required']
    },
    cloudinaryPublicId: {
      type: String
    },
    rating: {
      type: Number,
      default: 5.0,
      min: 1,
      max: 5
    },
    reviews: {
      type: Number,
      default: 1
    },
    badge: {
      type: String,
      default: 'Featured'
    },
    material: {
      type: String,
      default: 'Solid Natural Hardwood & Sustainable Fabrics'
    },
    dimensions: {
      type: String,
      default: 'Standard Architectural Specs'
    },
    inStock: {
      type: Boolean,
      default: true
    },
    description: {
      type: String,
      required: [true, 'Product description is required']
    },
    isCustom: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

export const Product = mongoose.model('Product', productSchema);

