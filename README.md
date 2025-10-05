# E-Commerce Mobile App

A comprehensive e-commerce mobile application built with React Native and Expo, featuring product listings, shopping cart, favorites, and user profile management.

# Video Link - [Tap here to view](https://drive.google.com/file/d/1JYQJ3CDN_w3bwr_rOR6o3xE7UZwf8Gjn/view?usp=sharing)

## Features

### ✅ Product Listing with Filter/Sort
- Display products from FakeStore API
- Filter by categories (All, Electronics, Clothing, Books, Home)
- Sort by Name, Price (Low to High), Price (High to Low), Rating
- Pull-to-refresh functionality

### ✅ Product Detail Screen
- Detailed product information with high-quality images
- Add to cart with quantity selection
- Add/remove from favorites
- Stock availability display
- Smooth navigation with back button

### ✅ Shopping Cart (Add/Remove/Update)
- Add products to cart with quantity management
- Update quantities with +/- buttons
- Remove items with confirmation dialog
- Real-time total calculation
- Empty cart state with helpful messaging

### ✅ Favorites/Wishlist
- Heart icon to add/remove favorites
- Dedicated favorites screen
- Persistent favorites across app sessions
- Empty state with guidance

### ✅ API Integration and State Management
- Global state management with React Context
- API integration with FakeStore API
- Error handling and loading states
- Optimistic UI updates

### ✅ Smooth Navigation + Modern UI/UX
- Tab-based navigation with 4 main screens
- Modern card-based design
- Consistent color scheme and typography
- Responsive layout for different screen sizes
- Smooth animations and transitions

## Project Structure

```
app/
├── app/
│   ├── (tabs)/
│   │   ├── index.jsx          # Products listing screen
│   │   ├── cart.jsx           # Shopping cart screen
│   │   ├── favorites.jsx      # Favorites/wishlist screen
│   │   └── explore.jsx        # User profile screen
│   ├── product/
│   │   └── [id].jsx          # Product detail screen
│   └── _layout.tsx           # Root layout with navigation
├── components/
│   ├── ProductCard.jsx       # Product card component
│   ├── FilterSort.jsx        # Filter and sort component
│   └── ui/
├── context/
│   └── AppContext.js         # Global state management
├── services/
│   └── api.js               # API service functions
├── types/
│   └── index.js             # Type definitions and constants
└── utils/
    └── helpers.js           # Utility functions
```

## Key Components

### AppContext
Global state management using React Context and useReducer for:
- Products data
- Shopping cart items
- Favorite products
- User information
- Loading and error states

### ProductCard
Reusable component displaying:
- Product image with favorite toggle
- Product name, category, and rating
- Price and add to cart button
- Navigation to product detail

### FilterSort
Interactive filtering and sorting:
- Horizontal scrollable category filters
- Sort options with visual feedback
- Real-time product filtering

## API Integration

Uses FakeStore API (https://fakestoreapi.com) for:
- Fetching product listings
- Individual product details
- Category information

## Installation & Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on device/simulator:
```bash
npm run android  # For Android
npm run ios      # For iOS
npm run web      # For Web
```

## Technologies Used

- **React Native** - Mobile app framework
- **Expo** - Development platform and tools
- **Expo Router** - File-based navigation
- **React Context** - State management
- **FakeStore API** - Product data source
- **Expo Image** - Optimized image component
- **React Native Safe Area Context** - Safe area handling

## Features Implementation

### State Management
- Centralized state with React Context
- Actions for cart operations, favorites, and product loading
- Persistent state across navigation

### Navigation
- Tab-based navigation with 4 main screens
- Stack navigation for product details
- Smooth transitions and proper back navigation

### UI/UX Design
- Modern card-based layout
- Consistent color scheme (#5352ed primary)
- Responsive design patterns
- Loading states and error handling
- Empty states with helpful messaging

### Performance Optimizations
- Memoized filtered and sorted products
- Optimized image loading with Expo Image
- Efficient list rendering with FlatList
- Pull-to-refresh functionality

This app demonstrates a complete e-commerce mobile experience with modern React Native development practices and a clean, maintainable codebase.