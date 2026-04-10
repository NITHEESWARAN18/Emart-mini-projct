const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Transaction = require('../models/Transaction');

// GET all products
router.get('/', async (req, res) => {
  try {
    const { search, category, status } = req.query;
    let filter = {};

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { sku: { $regex: search, $options: 'i' } }
      ];
    }
    if (category) filter.category = category;
    if (status === 'low') filter.quantity = { $gt: 0, $lt: 10 };
    if (status === 'out') filter.quantity = 0;

    const products = await Product.find(filter)
      .populate('category', 'name icon')
      .populate('supplier', 'name')
      .sort({ createdAt: -1 });

    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('category', 'name')
      .populate('supplier', 'name phone email');
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create product
router.post('/', async (req, res) => {
  try {
    const product = new Product(req.body);
    const saved = await product.save();
    res.status(201).json(saved);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'SKU already exists' });
    }
    res.status(400).json({ message: err.message });
  }
});

// PUT update product
router.put('/:id', async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Product not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE product
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PATCH update stock (Stock In / Stock Out)
router.patch('/:id/stock', async (req, res) => {
  try {
    const { type, quantity, reason, performedBy } = req.body;
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    const previousQuantity = product.quantity;
    let newQuantity;

    if (type === 'Stock In') {
      newQuantity = previousQuantity + Number(quantity);
    } else if (type === 'Stock Out') {
      if (quantity > previousQuantity) {
        return res.status(400).json({ message: 'Insufficient stock' });
      }
      newQuantity = previousQuantity - Number(quantity);
    } else {
      newQuantity = Number(quantity);
    }

    product.quantity = newQuantity;
    await product.save();

    // Log the transaction
    const transaction = new Transaction({
      product: product._id,
      type,
      quantity: Number(quantity),
      previousQuantity,
      newQuantity,
      reason,
      performedBy: performedBy || 'Admin'
    });
    await transaction.save();

    res.json({ product, transaction });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
