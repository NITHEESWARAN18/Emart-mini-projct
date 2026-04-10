const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Transaction = require('../models/Transaction');

// GET all products
router.get('/', async (req, res) => {
  try {
    const { search, category, status } = req.query;
    let filter = {};

    if (search) filter.name = { $regex: search, $options: 'i' };
    if (category) filter.category = category;
    if (status === 'low') filter.quantity = { $gt: 0, $lte: 10 };
    if (status === 'out') filter.quantity = 0;

    const products = await Product.find(filter).populate('category', 'name icon').sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('category', 'name icon');
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create product
router.post('/', async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();

    // Log initial stock transaction
    if (product.quantity > 0) {
      await Transaction.create({
        product: product._id,
        type: 'stock-in',
        quantity: product.quantity,
        previousQuantity: 0,
        newQuantity: product.quantity,
        reason: 'Initial stock entry'
      });
    }

    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT update product
router.put('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('category', 'name icon');
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PATCH update stock
router.patch('/:id/stock', async (req, res) => {
  try {
    const { type, quantity, reason } = req.body;
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });

    const previousQuantity = product.quantity;
    let newQuantity;

    if (type === 'stock-in') newQuantity = previousQuantity + quantity;
    else if (type === 'stock-out') {
      if (quantity > previousQuantity) return res.status(400).json({ error: 'Insufficient stock' });
      newQuantity = previousQuantity - quantity;
    } else {
      newQuantity = quantity; // adjustment sets exact quantity
    }

    product.quantity = newQuantity;
    await product.save();

    await Transaction.create({
      product: product._id,
      type,
      quantity,
      previousQuantity,
      newQuantity,
      reason
    });

    res.json({ product, message: 'Stock updated successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE product
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
