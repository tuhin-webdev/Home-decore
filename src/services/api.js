const API_BASE_URL = 'http://localhost:5000/api';

export const api = {
  // Fetch all products
  getProducts: async (category = 'all', search = '') => {
    try {
      const params = new URLSearchParams();
      if (category && category !== 'all') params.append('category', category);
      if (search && search.trim() !== '') params.append('search', search.trim());

      const url = `${API_BASE_URL}/products${params.toString() ? `?${params.toString()}` : ''}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      return data.data;
    } catch (err) {
      console.warn('Backend offline or error fetching products, using local state fallback:', err.message);
      return null;
    }
  },

  // Get single product
  getProduct: async (id) => {
    try {
      const res = await fetch(`${API_BASE_URL}/products/${id}`);
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      return data.data;
    } catch (err) {
      console.warn('Error fetching product from backend:', err.message);
      return null;
    }
  },

  // Upload image to Cloudinary via Backend
  uploadImage: async (imageFile) => {
    try {
      const formData = new FormData();
      formData.append('image', imageFile);
      formData.append('folder', 'home-decore/products');

      const res = await fetch(`${API_BASE_URL}/upload`, {
        method: 'POST',
        body: formData
      });

      if (!res.ok) throw new Error('Cloudinary upload failed');
      const data = await res.json();
      return data.url;
    } catch (err) {
      console.error('Upload Error:', err);
      throw err;
    }
  },

  // Create Product
  createProduct: async (productData) => {
    try {
      const res = await fetch(`${API_BASE_URL}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      });
      if (!res.ok) throw new Error('Failed to create product in backend');
      const data = await res.json();
      return data.data;
    } catch (err) {
      console.warn('Backend unavailable, saved locally:', err.message);
      return null;
    }
  },

  // Submit Order
  submitOrder: async (orderData) => {
    try {
      const res = await fetch(`${API_BASE_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });
      if (!res.ok) throw new Error('Failed to submit order');
      const data = await res.json();
      return data.data;
    } catch (err) {
      console.warn('Order saved locally (backend offline):', err.message);
      return null;
    }
  }
};

