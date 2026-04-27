const express = require('express');
const router = express.Router();

// Mock data
const mockRestaurant = {
  id: '1',
  name: 'The Gourmet Kitchen',
  description: 'Fine dining experience with authentic Italian cuisine',
  image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
  rating: 4.8,
  reviewCount: 1250,
  cuisine: ['Italian', 'Mediterranean', 'Fine Dining'],
  address: '123 Main Street, Downtown, NY 10001',
  phone: '+1-234-567-8900',
  openingHours: 'Mon-Sun: 11:00 AM - 11:00 PM',
  deliveryTime: '30-45 min',
  minimumOrder: 15,
};

const mockCategories = [
  { id: '1', name: 'Appetizers', icon: '🥗', itemCount: 12 },
  { id: '2', name: 'Main Course', icon: '🍝', itemCount: 24 },
  { id: '3', name: 'Pizza', icon: '🍕', itemCount: 15 },
  { id: '4', name: 'Pasta', icon: '🍝', itemCount: 18 },
  { id: '5', name: 'Desserts', icon: '🍰', itemCount: 10 },
  { id: '6', name: 'Beverages', icon: '🥤', itemCount: 20 },
];

// @route   GET /api/restaurants/:id
router.get('/:id', (req, res) => {
  res.json({ success: true, data: mockRestaurant });
});

// @route   GET /api/restaurants/table/:tableId
router.get('/table/:tableId', (req, res) => {
  res.json({ success: true, data: mockRestaurant });
});

// @route   GET /api/restaurants/:id/categories
router.get('/:id/categories', (req, res) => {
  res.json({ success: true, data: mockCategories });
});

module.exports = router;
