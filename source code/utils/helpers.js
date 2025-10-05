import { SORT_OPTIONS } from '../types/index.js';

export const sortProducts = (products, sortBy) => {
  const sorted = [...products];
  
  switch (sortBy) {
    case SORT_OPTIONS.NAME:
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case SORT_OPTIONS.PRICE_LOW:
      return sorted.sort((a, b) => a.price - b.price);
    case SORT_OPTIONS.PRICE_HIGH:
      return sorted.sort((a, b) => b.price - a.price);
    case SORT_OPTIONS.RATING:
      return sorted.sort((a, b) => b.rating - a.rating);
    default:
      return sorted;
  }
};

export const filterProducts = (products, category) => {
  if (category === 'all') return products;
  return products.filter(product => product.category === category);
};

export const formatPrice = (price) => {
  return `$${price.toFixed(2)}`;
};

export const calculateCartTotal = (cart) => {
  return cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
};

export const getCartItemCount = (cart) => {
  return cart.reduce((count, item) => count + item.quantity, 0);
};