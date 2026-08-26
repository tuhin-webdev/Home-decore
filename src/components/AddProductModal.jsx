import React, { useState } from 'react';
import { useFurniture } from '../context/FurnitureContext';
import { X, Boxes, Link as LinkIcon, Check } from 'lucide-react';

const presetImages = {
  'preset-1': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&auto=format&fit=crop&q=80',
  'preset-2': 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&auto=format&fit=crop&q=80',
  'preset-3': 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=80'
};

export const AddProductModal = () => {
  const { isAddProductOpen, closeAddProductModal, addProduct } = useFurniture();

  const [formData, setFormData] = useState({
    title: '',
    category: 'chairs',
    price: '',
    deliveryCharge: '',
    deliveryTime: '3 Business Days',
    material: '',
    dimensions: '',
    preset: 'preset-1',
    customUrl: '',
    description: ''
  });

  if (!isAddProductOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const price = parseFloat(formData.price) || 0;
    const deliveryCharge = parseFloat(formData.deliveryCharge) || 0;

    let imageUrl = presetImages[formData.preset] || presetImages['preset-1'];
    if (formData.preset === 'custom-url') {
      imageUrl = formData.customUrl.trim() || presetImages['preset-1'];
    }

    addProduct({
      title: formData.title.trim(),
      category: formData.category,
      price,
      deliveryCharge,
      deliveryTime: formData.deliveryTime.trim() || '3 Business Days',
      material: formData.material.trim() || 'Handcrafted Sustainable Hardwood',
      dimensions: formData.dimensions.trim() || 'Architectural Custom Dimensions',
      image: imageUrl,
      description: formData.description.trim() || 'Artisanal luxury piece designed with exceptional durability and ergonomic elegance.'
    });

    closeAddProductModal();
    setFormData({
      title: '',
      category: 'chairs',
      price: '',
      deliveryCharge: '',
      deliveryTime: '3 Business Days',
      material: '',
      dimensions: '',
      preset: 'preset-1',
      customUrl: '',
      description: ''
    });
  };

  return (
    <div className="modal-overlay active" onClick={closeAddProductModal}>
      <div 
        className="modal-card add-product-modal" 
        onClick={(e) => e.stopPropagation()}
        role="dialog" 
        aria-modal="true"
      >
        <button 
          type="button" 
          className="modal-close-btn" 
          onClick={closeAddProductModal} 
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        <div className="add-product-header">
          <div className="header-icon">
            <Boxes size={24} />
          </div>
          <div>
            <h2>Add New Furniture Item</h2>
            <p>Fill out the product information, delivery fees, and image details below to publish to the catalog.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="add-product-form">
          <div className="form-grid">
            
            {/* Product Name */}
            <div className="form-group full-width">
              <label htmlFor="title">Product Name *</label>
              <input 
                type="text" 
                id="title" 
                name="title" 
                placeholder="e.g. Nordic Minimalist Armchair" 
                value={formData.title} 
                onChange={handleChange} 
                required 
              />
            </div>

            {/* Category */}
            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select 
                id="category" 
                name="category" 
                value={formData.category} 
                onChange={handleChange} 
                required
              >
                <option value="chairs">Chairs & Armchairs</option>
                <option value="couches">Couches & Sofas</option>
                <option value="outdoor">Outdoor Living</option>
                <option value="lighting">Lamps & Lighting</option>
                <option value="tables">Tables & Consoles</option>
              </select>
            </div>

            {/* Product Price */}
            <div className="form-group">
              <label htmlFor="price">Product Price ($ USD) *</label>
              <div className="input-prefix-wrapper">
                <span className="input-prefix">$</span>
                <input 
                  type="number" 
                  id="price" 
                  name="price" 
                  placeholder="299.00" 
                  min="1" 
                  step="0.01" 
                  value={formData.price} 
                  onChange={handleChange} 
                  required 
                />
              </div>
            </div>

            {/* Delivery Charge */}
            <div className="form-group">
              <label htmlFor="deliveryCharge">Delivery Charge ($ USD) *</label>
              <div className="input-prefix-wrapper">
                <span className="input-prefix">$</span>
                <input 
                  type="number" 
                  id="deliveryCharge" 
                  name="deliveryCharge" 
                  placeholder="25.00" 
                  min="0" 
                  step="0.01" 
                  value={formData.deliveryCharge} 
                  onChange={handleChange} 
                  required 
                />
              </div>
              <small className="field-hint">Enter 0 for Free Delivery</small>
            </div>

            {/* Delivery Days */}
            <div className="form-group">
              <label htmlFor="deliveryTime">Delivery Time Estimate *</label>
              <input 
                type="text" 
                id="deliveryTime" 
                name="deliveryTime" 
                placeholder="e.g. 3 Business Days" 
                value={formData.deliveryTime} 
                onChange={handleChange} 
                required 
              />
            </div>

            {/* Material */}
            <div className="form-group">
              <label htmlFor="material">Material & Finish</label>
              <input 
                type="text" 
                id="material" 
                name="material" 
                placeholder="e.g. Solid Walnut Wood & Bouclé Fabric" 
                value={formData.material} 
                onChange={handleChange} 
              />
            </div>

            {/* Dimensions */}
            <div className="form-group">
              <label htmlFor="dimensions">Dimensions (W x D x H)</label>
              <input 
                type="text" 
                id="dimensions" 
                name="dimensions" 
                placeholder='e.g. 30"W x 32"D x 31"H' 
                value={formData.dimensions} 
                onChange={handleChange} 
              />
            </div>

            {/* Image Preset Picker */}
            <div className="form-group full-width">
              <label>Product Image Source *</label>
              <div className="image-preset-picker">
                <label className="preset-option">
                  <input 
                    type="radio" 
                    name="preset" 
                    value="preset-1" 
                    checked={formData.preset === 'preset-1'} 
                    onChange={handleChange} 
                  />
                  <img src={presetImages['preset-1']} alt="Preset 1" />
                  <span>Velvet Chair</span>
                </label>
                <label className="preset-option">
                  <input 
                    type="radio" 
                    name="preset" 
                    value="preset-2" 
                    checked={formData.preset === 'preset-2'} 
                    onChange={handleChange} 
                  />
                  <img src={presetImages['preset-2']} alt="Preset 2" />
                  <span>Green Sofa</span>
                </label>
                <label className="preset-option">
                  <input 
                    type="radio" 
                    name="preset" 
                    value="preset-3" 
                    checked={formData.preset === 'preset-3'} 
                    onChange={handleChange} 
                  />
                  <img src={presetImages['preset-3']} alt="Preset 3" />
                  <span>Desk & Lamp</span>
                </label>
                <label className="preset-option">
                  <input 
                    type="radio" 
                    name="preset" 
                    value="custom-url" 
                    checked={formData.preset === 'custom-url'} 
                    onChange={handleChange} 
                  />
                  <div className="preset-custom-box"><LinkIcon size={20} /></div>
                  <span>Custom URL</span>
                </label>
              </div>

              {formData.preset === 'custom-url' && (
                <div style={{ marginTop: 10 }}>
                  <input 
                    type="url" 
                    name="customUrl" 
                    placeholder="https://example.com/image.jpg" 
                    value={formData.customUrl} 
                    onChange={handleChange} 
                  />
                </div>
              )}
            </div>

            {/* Description */}
            <div className="form-group full-width">
              <label htmlFor="description">Product Description</label>
              <textarea 
                id="description" 
                name="description" 
                rows="3" 
                placeholder="Describe the comfort, craftsmanship, styling, and distinctive qualities of this furniture..."
                value={formData.description}
                onChange={handleChange}
              ></textarea>
            </div>

          </div>

          <div className="form-footer">
            <button type="button" className="btn btn-outline" onClick={closeAddProductModal}>Cancel</button>
            <button type="submit" className="btn btn-primary btn-large">
              <Check size={18} />
              <span>Publish Product</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

