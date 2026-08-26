import React from 'react';
import { FurnitureProvider, useFurniture } from './context/FurnitureContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PerksBar } from './components/PerksBar';
import { CategoryShowcase } from './components/CategoryShowcase';
import { Collections } from './components/Collections';
import { FlashSaleBanner } from './components/FlashSaleBanner';
import { DealsSection } from './components/DealsSection';
import { Testimonials } from './components/Testimonials';
import { BlogSection } from './components/BlogSection';
import { InstagramGallery } from './components/InstagramGallery';
import { FaqSection } from './components/FaqSection';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { ProductDetailPage } from './components/ProductDetailPage';
import { ProductModal } from './components/ProductModal';
import { AddProductModal } from './components/AddProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { AuthModal } from './components/AuthModal';
import { Toast } from './components/Toast';

const AppContent = () => {
  const { currentView, activeProductId } = useFurniture();

  return (
    <div className="app-root">
      <Toast />
      <Header />
      
      <main className="main-content">
        {currentView === 'product-detail' ? (
          <ProductDetailPage productId={activeProductId} />
        ) : (
          <>
            {/* 1. Hero Section (Image 1) */}
            <Hero />

            {/* 2. Perks Bar (Image 2) */}
            <PerksBar />

            {/* 3. Category Showcase (Image 2) */}
            <CategoryShowcase />

            {/* 4. Products Collections (Image 2) */}
            <Collections />

            {/* 5. Flash Sale Banner (Image 2) */}
            <FlashSaleBanner />

            {/* 6. Deals of the Day & Promo Banners (Image 3) */}
            <DealsSection />

            {/* 7. What Our Clients Say (Image 3) */}
            <Testimonials />

            {/* 8. Our Latest News & Blogs (Image 4) */}
            <BlogSection />

            {/* 9. Follow Us On Instagram (Image 4) */}
            <InstagramGallery />

            {/* 10. Question? Look here (Image 4 & 5) */}
            <FaqSection />

            {/* 11. Subscribe to Our Newsletter (Image 5) */}
            <Newsletter />
          </>
        )}
      </main>

      {/* 12. Luxury Footer (Image 5) */}
      <Footer />

      {/* Modals & Drawers */}
      <ProductModal />
      <AddProductModal />
      <CartDrawer />
      <CheckoutModal />
      <OrderSuccessModal />
      <AuthModal />
    </div>
  );
};

export function App() {
  return (
    <FurnitureProvider>
      <AppContent />
    </FurnitureProvider>
  );
}

export default App;
