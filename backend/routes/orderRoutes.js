const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const auth = require('../middleware/auth');

// POST /orders - Convert cart to order
router.post('/', auth, async (req, res) => {
  try {
    // Find user's cart
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.item');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    // Create order from cart
    const order = new Order({
      user: req.user._id,
      cart: cart._id,
      items: cart.items.map(cartItem => ({ item: cartItem.item._id }))
    });

    await order.save();

    // Clear the cart after creating order
    cart.items = [];
    await cart.save();

    // Populate order items for response
    await order.populate('items.item');

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /orders - List all orders for the authenticated user
router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('items.item')
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
