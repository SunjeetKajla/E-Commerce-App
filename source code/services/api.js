const API_BASE_URL = 'https://fakestoreapi.com';

export const api = {
  async getProducts() {
    try {
      const response = await fetch(`${API_BASE_URL}/products`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data.map(product => ({
        id: product.id.toString(),
        name: product.title,
        price: product.price,
        image: product.image,
        description: product.description,
        category: product.category,
        rating: product.rating.rate,
        stock: Math.floor(Math.random() * 50) + 10
      }));
    } catch (error) {
      console.error('Error fetching products:', error);
      throw new Error('Failed to fetch products. Please check your internet connection.');
    }
  },

  async getProduct(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/products/${id}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const product = await response.json();
      return {
        id: product.id.toString(),
        name: product.title,
        price: product.price,
        image: product.image,
        description: product.description,
        category: product.category,
        rating: product.rating.rate,
        stock: Math.floor(Math.random() * 50) + 10
      };
    } catch (error) {
      console.error('Error fetching product:', error);
      throw new Error('Failed to fetch product. Please check your internet connection.');
    }
  },

  async getCategories() {
    try {
      const response = await fetch(`${API_BASE_URL}/products/categories`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw new Error('Failed to fetch categories. Please check your internet connection.');
    }
  }
};