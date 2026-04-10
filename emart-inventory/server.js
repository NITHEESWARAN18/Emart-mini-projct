const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ MongoDB Error:", err));

// Routes
const productRoutes = require('./routes/products');
const categoryRoutes = require('./routes/categories');
const supplierRoutes = require('./routes/suppliers');
const transactionRoutes = require('./routes/transactions');

app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/suppliers', supplierRoutes);
app.use('/api/transactions', transactionRoutes);

// Dashboard stats route
app.get('/api/dashboard', async (req, res) => {
  try {
    const Product = require('./models/Product');
    const Transaction = require('./models/Transaction');
    const Supplier = require('./models/Supplier');

    const totalProducts = await Product.countDocuments();
    const lowStockItems = await Product.countDocuments({ quantity: { $lt: 10 } });
    const outOfStock = await Product.countDocuments({ quantity: 0 });
    const totalSuppliers = await Supplier.countDocuments();

    const allProducts = await Product.find();
    const totalInventoryValue = allProducts.reduce((sum, p) => sum + (p.price * p.quantity), 0);

    const recentTransactions = await Transaction.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('product', 'name');

    res.json({
      totalProducts,
      lowStockItems,
      outOfStock,
      totalSuppliers,
      totalInventoryValue: totalInventoryValue.toFixed(2),
      recentTransactions
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Serve frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 EMart Inventory Server running on http://localhost:${PORT}`);
});
