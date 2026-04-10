const mongoose = require('mongoose');
require('dotenv').config();

const Category = require('./models/Category');
const Supplier = require('./models/Supplier');
const Product = require('./models/Product');

const seedData = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB...');

  // Clear existing
  await Category.deleteMany();
  await Supplier.deleteMany();
  await Product.deleteMany();

  // Seed Categories
  const categories = await Category.insertMany([
    { name: 'Fruits & Vegetables', icon: '🥦', description: 'Fresh produce' },
    { name: 'Dairy & Eggs', icon: '🥛', description: 'Milk, cheese, eggs' },
    { name: 'Bakery', icon: '🍞', description: 'Bread and baked goods' },
    { name: 'Beverages', icon: '🧃', description: 'Drinks and juices' },
    { name: 'Snacks', icon: '🍿', description: 'Chips, biscuits, namkeen' },
    { name: 'Grains & Pulses', icon: '🌾', description: 'Rice, wheat, dal' },
    { name: 'Spices & Condiments', icon: '🌶️', description: 'Masalas and sauces' },
    { name: 'Frozen Foods', icon: '❄️', description: 'Frozen meals and items' },
  ]);

  // Seed Suppliers
  const suppliers = await Supplier.insertMany([
    { name: 'Agro Fresh Farms', contactPerson: 'Ravi Kumar', phone: '9876543210', email: 'ravi@agrofresh.com', city: 'Chennai', isActive: true },
    { name: 'Metro Dairy Co.', contactPerson: 'Priya Sharma', phone: '9823456781', email: 'priya@metrodairy.com', city: 'Coimbatore', isActive: true },
    { name: 'GrainMaster Pvt Ltd', contactPerson: 'Suresh Babu', phone: '9812345670', email: 'suresh@grainmaster.in', city: 'Madurai', isActive: true },
    { name: 'BevWorld Distributors', contactPerson: 'Anita Pillai', phone: '9898765432', email: 'anita@bevworld.com', city: 'Trichy', isActive: true },
  ]);

  // Seed Products
  await Product.insertMany([
    { name: 'Basmati Rice', sku: 'GR001', category: categories[5]._id, supplier: suppliers[2]._id, price: 85, costPrice: 70, quantity: 150, unit: 'kg', reorderLevel: 20 },
    { name: 'Toor Dal', sku: 'GR002', category: categories[5]._id, supplier: suppliers[2]._id, price: 120, costPrice: 100, quantity: 80, unit: 'kg', reorderLevel: 15 },
    { name: 'Aashirvaad Atta 5kg', sku: 'GR003', category: categories[5]._id, supplier: suppliers[2]._id, price: 230, costPrice: 195, quantity: 60, unit: 'pack', reorderLevel: 10 },
    { name: 'Amul Full Cream Milk 1L', sku: 'DY001', category: categories[1]._id, supplier: suppliers[1]._id, price: 68, costPrice: 58, quantity: 45, unit: 'litre', reorderLevel: 20 },
    { name: 'Amul Butter 500g', sku: 'DY002', category: categories[1]._id, supplier: suppliers[1]._id, price: 265, costPrice: 240, quantity: 8, unit: 'pack', reorderLevel: 10 },
    { name: 'Eggs (Dozen)', sku: 'DY003', category: categories[1]._id, supplier: suppliers[1]._id, price: 84, costPrice: 72, quantity: 30, unit: 'dozen', reorderLevel: 10 },
    { name: 'Tomatoes', sku: 'FV001', category: categories[0]._id, supplier: suppliers[0]._id, price: 40, costPrice: 30, quantity: 25, unit: 'kg', reorderLevel: 5 },
    { name: 'Onions', sku: 'FV002', category: categories[0]._id, supplier: suppliers[0]._id, price: 35, costPrice: 25, quantity: 0, unit: 'kg', reorderLevel: 10 },
    { name: 'Britannia Bread', sku: 'BK001', category: categories[2]._id, supplier: suppliers[0]._id, price: 45, costPrice: 38, quantity: 18, unit: 'pack', reorderLevel: 10 },
    { name: 'Lay\'s Classic Chips', sku: 'SN001', category: categories[4]._id, supplier: suppliers[3]._id, price: 20, costPrice: 16, quantity: 120, unit: 'pack', reorderLevel: 20 },
    { name: 'Parle-G Biscuits', sku: 'SN002', category: categories[4]._id, supplier: suppliers[3]._id, price: 10, costPrice: 8, quantity: 200, unit: 'pack', reorderLevel: 30 },
    { name: 'Sprite 2L', sku: 'BV001', category: categories[3]._id, supplier: suppliers[3]._id, price: 95, costPrice: 80, quantity: 5, unit: 'piece', reorderLevel: 15 },
    { name: 'Real Juice Mango 1L', sku: 'BV002', category: categories[3]._id, supplier: suppliers[3]._id, price: 110, costPrice: 90, quantity: 40, unit: 'piece', reorderLevel: 10 },
    { name: 'MDH Garam Masala', sku: 'SP001', category: categories[6]._id, supplier: suppliers[2]._id, price: 75, costPrice: 60, quantity: 35, unit: 'pack', reorderLevel: 10 },
    { name: 'McCain Fries 400g', sku: 'FZ001', category: categories[7]._id, supplier: suppliers[1]._id, price: 165, costPrice: 140, quantity: 22, unit: 'pack', reorderLevel: 8 },
  ]);

  console.log('✅ Seed data inserted successfully!');
  console.log(`   - ${categories.length} categories`);
  console.log(`   - ${suppliers.length} suppliers`);
  console.log(`   - 15 products`);
  process.exit(0);
};

seedData().catch(err => {
  console.error('Seed error:', err);
  process.exit(1);
});
