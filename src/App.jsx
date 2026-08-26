import React from 'react';
import { FurnitureProvider, useFurniture } from './context/FurnitureContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Collections } from './components/Collections';
import { AboutUs } from './components/AboutUs';
import { Services } from './components/Services';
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
            <Hero />
            <Collections />
            <AboutUs />
          </>
        )}
        <Services />
      </main>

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
