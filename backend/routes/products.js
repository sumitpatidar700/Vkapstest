const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const auth = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// multer setup - save in /uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadDir = path.join(__dirname, '..', 'uploads');
        if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        const ext = path.extname(file.originalname);
        cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + ext);
    }
});
const upload = multer({ storage });

// PUBLIC: GET /api/products (list)
router.get('/', async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUBLIC: GET /api/products/:id
router.get('/:id', async (req, res) => {
    try {
        const p = await Product.findById(req.params.id);
        if (!p) return res.status(404).json({ message: 'Product not found' });
        res.json(p);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// AUTH: POST /api/products (create) — image optional
router.post('/', auth, upload.single('image'), async (req, res) => {
    try {
        const { name, price, category, inStock } = req.body;
        if (!name || !price || !category) {
            return res.status(400).json({ message: 'name, price and category required' });
        }
        const priceNum = Number(price);
        if (isNaN(priceNum) || priceNum < 0) {
            return res.status(400).json({ message: 'price must be a positive number' });
        }
        const product = new Product({
            name,
            price: priceNum,
            category,
            inStock: inStock === undefined ? true : (inStock === 'true' || inStock === true),
        });
        if (req.file) {
            // save relative path e.g. /uploads/filename
            product.image = `/uploads/${req.file.filename}`;
        }
        await product.save();
        res.status(201).json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// AUTH: PUT /api/products/:id (update, image optional)
router.put('/:id', auth, upload.single('image'), async (req, res) => {
    try {
        const { name, price, category, inStock } = req.body;
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        if (name !== undefined) product.name = name;
        if (price !== undefined) {
            const priceNum = Number(price);
            if (isNaN(priceNum) || priceNum < 0) return res.status(400).json({ message: 'price must be positive number' });
            product.price = priceNum;
        }
        if (category !== undefined) product.category = category;
        if (inStock !== undefined) product.inStock = (inStock === 'true' || inStock === true);

        if (req.file) {
            // optional: remove previous image file (not required here)
            product.image = `/uploads/${req.file.filename}`;
        }
        await product.save();
        res.json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// AUTH: DELETE /api/products/:id
router.delete('/:id', auth, async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        // optionally delete image file
        if (product.image) {
            const imgPath = path.join(__dirname, '..', product.image);
            if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
        }
        res.json({ message: 'Product deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;