const express = require('express');
const router = express.Router();

const mockMenuItems = [
  {
    id: '1',
    name: 'Margherita Pizza',
    description: 'Classic pizza with fresh mozzarella, tomatoes, and basil',
    price: 14.99,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600',
    categoryId: '3',
    categoryName: 'Pizza',
    isVegetarian: true,
    isVegan: false,
    isGlutenFree: false,
    isSpicy: false,
    calories: 850,
    preparationTime: 20,
    rating: 4.7,
    reviewCount: 342,
    isAvailable: true,
    tags: ['Popular', 'Classic'],
  },
  // Add more items as needed
];

// @route   GET /api/menu/:id
router.get('/:id', (req, res) => {
  const item = mockMenuItems.find(i => i.id === req.params.id);
  if (!item) {
    return res.status(404).json({ success: false, message: 'Item not found' });
  }
  res.json({ success: true, data: item });
});

module.exports = router;
