const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');

// POST checkout
router.post('/', async (req, res) => {
    try {
        const { customerName, customerEmail, cartItems } = req.body;

        if (!customerName || !customerEmail) {
            return res.status(400).json({ message: 'Name and email are required' });
        }

        const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        const order = new Order({
            userId: 'mock-user-001',
            customerName,
            customerEmail,
            items: cartItems,
            total: total.toFixed(2),
            timestamp: new Date()
        });

        await order.save();

        // Clear cart after checkout
        await Cart.findOneAndUpdate(
            { userId: 'mock-user-001' },
            { items: [] }
        );

        res.json({
            message: 'Order placed successfully!',
            receipt: {
                orderId: order._id,
                customerName: order.customerName,
                customerEmail: order.customerEmail,
                items: order.items,
                total: order.total,
                timestamp: order.timestamp
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Checkout error', error: error.message });
    }
});

module.exports = router;