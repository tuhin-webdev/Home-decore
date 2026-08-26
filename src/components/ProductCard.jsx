import React, { useState } from 'react';
import { Heart, Share2, Star } from 'lucide-react';
import { useFurniture } from '../context/FurnitureContext';

export const ProductCard = ({ product }) => {
  const { addToCart, navigateToProduct, showToast } = useFurniture();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeDot, setActiveDot] = useState(0);

  const handleCardClick = (e) => {
    // If clicking on action buttons or dots, don't navigate
    if (e.target.closest('.card-floating-actions') || e.target.closest('.card-action-btn') || e.target.closest('.variant-dot')) {
      return;
    }
    navigateToProduct(product.id);
  };

  const toggleWishlist = (e) => {
    e.stopPropagation();
    setIsWishlisted((prev) => !prev);
    showToast(
      isWishlisted
        ? `Removed "${product.title}" from Wishlist`
        : `Added "${product.title}" to your Wishlist! ♥`,
      'info'
    );
  };

  const handleShare = (e) => {
    e.stopPropagation();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast(`Link to "${product.title}" copied to clipboard!`, 'success');
    } else {
      showToast(`Sharing "${product.title}"`, 'info');
    }
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product.id, 1);
  };

  // Render 5 stars based on rating
  const renderStars = (rating = 4.8) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          size={14}
          fill={i <= Math.round(rating) ? '#FF5E5E' : 'none'}
          color={i <= Math.round(rating) ? '#FF5E5E' : '#E0D6CD'}
          strokeWidth={2}
        />
      );
    }
    return stars;
  };

  return (
    <div className="product-reference-card" onClick={handleCardClick}>
      
      {/* Top-Right Floating Coral Action Badge (Wishlist + Share) */}
      <div className="card-floating-actions">
        <button
          type="button"
          className={`action-btn wishlist-btn ${isWishlisted ? 'active' : ''}`}
          onClick={toggleWishlist}
          title="Wishlist"
          aria-label="Wishlist"
        >
          <Heart size={16} fill={isWishlisted ? '#FFFFFF' : 'none'} color="#FFFFFF" />
        </button>
        <button
          type="button"
          className="action-btn share-btn"
          onClick={handleShare}
          title="Share Product"
          aria-label="Share"
        >
          <Share2 size={16} color="#FFFFFF" />
        </button>
      </div>

      {/* Centered Product Image */}
      <div className="card-image-box">
        <img
          src={product.image}
          alt={product.title}
          className="card-main-image"
          onError={(e) => {
            e.target.src = '/assets/hero_couch.jpg';
          }}
        />
      </div>

      {/* Variant / Pagination Dots */}
      <div className="card-variant-dots">
        {[0, 1, 2].map((idx) => (
          <span
            key={idx}
            className={`variant-dot ${activeDot === idx ? 'active' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setActiveDot(idx);
            }}
          />
        ))}
      </div>

      {/* Card Content: Title, Price, Ratings */}
      <div className="card-info-box">
        <h3 className="card-product-title">{product.title}</h3>
        <div className="card-pricing-row">
          <span className="card-price-amount">${product.price.toFixed(2)}</span>
          {product.oldPrice && product.oldPrice > product.price && (
            <span className="card-old-price">${product.oldPrice.toFixed(2)}</span>
          )}
        </div>
        <div className="card-stars-row">
          {renderStars(product.rating || 4.9)}
        </div>
      </div>

      {/* Bottom Centered Pill Button */}
      <div className="card-bottom-button-wrapper">
        <button
          type="button"
          className="card-action-btn btn-add-to-card"
          onClick={handleAddToCart}
        >
          Add To Card
        </button>
      </div>

    </div>
  );
};

