const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// GET cart
router.get('/', async (req, res) => {
    try {
        let cart = await Cart.findOne({ userId: 'mock-user-001' });

        if (!cart) {
            cart = new Cart({ userId: 'mock-user-001', items: [] });
            await cart.save();
        }

        const total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        res.json({ cart, total: total.toFixed(2) });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching cart', error: error.message });
    }
});

// POST add to cart
router.post('/', async (req, res) => {
    try {
        const { productId, quantity = 1 } = req.body;

        // Get product details
        const product = await Product.findOne({ id: productId });
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        let cart = await Cart.findOne({ userId: 'mock-user-001' });

        if (!cart) {
            cart = new Cart({ userId: 'mock-user-001', items: [] });
        }

        // Check if item already in cart
        const existingItem = cart.items.find(item => item.productId === productId);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.items.push({
                productId: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
                quantity
            });
        }

        await cart.save();

        const total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        res.json({ cart, total: total.toFixed(2), message: 'Item added to cart!' });
    } catch (error) {
        res.status(500).json({ message: 'Error adding to cart', error: error.message });
    }
});

// DELETE remove from cart
router.delete('/:id', async (req, res) => {
    try {
        const productId = parseInt(req.params.id);

        let cart = await Cart.findOne({ userId: 'mock-user-001' });

        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }

        cart.items = cart.items.filter(item => item.productId !== productId);
        await cart.save();

        const total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        res.json({ cart, total: total.toFixed(2), message: 'Item removed from cart' });
    } catch (error) {
        res.status(500).json({ message: 'Error removing item', error: error.message });
    }
});

// PUT update quantity
router.put('/:id', async (req, res) => {
    try {
        const productId = parseInt(req.params.id);
        const { quantity } = req.body;

        let cart = await Cart.findOne({ userId: 'mock-user-001' });

        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }

        const item = cart.items.find(item => item.productId === productId);

        if (item) {
            item.quantity = quantity;
            await cart.save();
        }

        const total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        res.json({ cart, total: total.toFixed(2) });
    } catch (error) {
        res.status(500).json({ message: 'Error updating quantity', error: error.message });
    }
});

module.exports = router;