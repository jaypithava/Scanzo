const express = require('express');
const router = express.Router();

const orders = [];

// @route   POST /api/orders
router.post('/', (req, res) => {
  const order = {
    id: Date.now().toString(),
    orderNumber: `ORD-${Date.now()}`,
    ...req.body,
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  orders.push(order);
  res.status(201).json({ success: true, data: order });
});

// @route   GET /api/orders/:id
router.get('/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found' });
  }
  res.json({ success: true, data: order });
});

// @route   GET /api/users/:userId/orders
router.get('/users/:userId/orders', (req, res) => {
  const userOrders = orders.filter(o => o.userId === req.params.userId);
  res.json({ success: true, data: userOrders });
});

// @route   POST /api/orders/:id/cancel
router.post('/:id/cancel', (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found' });
  }
  order.status = 'cancelled';
  order.updatedAt = new Date().toISOString();
  res.json({ success: true, data: order });
});

module.exports = router;
