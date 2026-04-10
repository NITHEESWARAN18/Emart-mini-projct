const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');

// GET all transactions
router.get('/', async (req, res) => {
  try {
    const { type, limit = 50 } = req.query;
    let filter = {};
    if (type) filter.type = type;

    const transactions = await Transaction.find(filter)
      .populate('product', 'name unit')
      .sort({ date: -1 })
      .limit(parseInt(limit));

    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
