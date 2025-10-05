// Type definitions for JSDoc comments

/**
 * @typedef {Object} Product
 * @property {string} id
 * @property {string} name
 * @property {number} price
 * @property {string} image
 * @property {string} description
 * @property {string} category
 * @property {number} rating
 * @property {number} stock
 */

/**
 * @typedef {Object} CartItem
 * @property {Product} product
 * @property {number} quantity
 */

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} name
 * @property {string} email
 */

export const SORT_OPTIONS = {
  NAME: 'name',
  PRICE_LOW: 'price-low',
  PRICE_HIGH: 'price-high',
  RATING: 'rating'
};

export const FILTER_CATEGORIES = {
  ALL: 'all',
  ELECTRONICS: 'electronics',
  JEWELERY: 'jewelery',
  MENS_CLOTHING: "men's clothing",
  WOMENS_CLOTHING: "women's clothing"
};