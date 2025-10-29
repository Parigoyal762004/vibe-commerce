const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const axios = require('axios');

// GET all products (with Fake Store API integration)
router.get('/', async (req, res) => {
    try {
        // Check if products exist in DB
        let products = await Product.find();

        // If no products, fetch from Fake Store API
        if (products.length === 0) {
            const response = await axios.get('https://fakestoreapi.com/products?limit=10');
            products = response.data;

            // Save to DB
            await Product.insertMany(products);
        }

        res.json(products);
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ message: 'Error fetching products', error: error.message });
    }
});

module.exports = router;