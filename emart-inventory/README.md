# 🛒 EMart Grocery Shop – Inventory Management System
### DBMS Mini Project | Node.js + Express + MongoDB

---

## 📁 Project Structure
```
emart-inventory/
├── server.js             ← Express server entry point
├── seed.js               ← Seed demo data into MongoDB
├── .env                  ← Environment variables
├── package.json
├── models/
│   ├── Product.js        ← Product schema (name, SKU, price, qty...)
│   ├── Category.js       ← Category schema
│   ├── Supplier.js       ← Supplier schema
│   └── Transaction.js    ← Stock in/out log schema
├── routes/
│   ├── products.js       ← CRUD + stock update APIs
│   ├── categories.js     ← Category APIs
│   ├── suppliers.js      ← Supplier APIs
│   └── transactions.js   ← Transaction log APIs
└── public/
    └── index.html        ← Frontend UI (vanilla HTML/CSS/JS)
```

---

## ⚙️ Prerequisites
- **Node.js** (v16+) — https://nodejs.org
- **MongoDB** (local) — https://www.mongodb.com/try/download/community
- **VS Code** (recommended)

---

## 🚀 Setup & Run

### Step 1 – Install MongoDB
Make sure MongoDB is running locally on port `27017`.

**Windows:** Start MongoDB service or run `mongod`
**Mac:** `brew services start mongodb-community`

### Step 2 – Open in VS Code
```bash
cd emart-inventory
code .
```

### Step 3 – Install Dependencies
Open VS Code terminal and run:
```bash
npm install
```

### Step 4 – Seed Demo Data (Optional but Recommended)
```bash
node seed.js
```
This inserts 15 sample grocery products, 8 categories, and 4 suppliers.

### Step 5 – Start the Server
```bash
npm start
```
Or with auto-reload:
```bash
npm run dev
```

### Step 6 – Open in Browser
```
http://localhost:5000
```

---

## 📋 Features

| Feature | Description |
|---------|-------------|
| 📊 Dashboard | Live stats: total products, inventory value, suppliers, low stock count |
| 📦 Products | Full CRUD – Add, Edit, Delete products with SKU, category, supplier |
| 📥 Stock In/Out | Update stock levels with transaction logging |
| 🏷️ Categories | Manage grocery categories with emoji icons |
| 🚚 Suppliers | Vendor/supplier management with contact details |
| 🔄 Stock Log | Complete audit trail of all stock transactions |
| ⚠️ Low Stock Alerts | View and restock items below reorder level |

---

## 🗄️ MongoDB Collections

| Collection | Description |
|------------|-------------|
| `products` | All grocery products |
| `categories` | Product categories |
| `suppliers` | Vendor/supplier info |
| `transactions` | Stock in/out history |

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard` | Dashboard stats |
| GET | `/api/products` | List products (with search/filter) |
| POST | `/api/products` | Create product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |
| PATCH | `/api/products/:id/stock` | Update stock level |
| GET | `/api/categories` | List categories |
| POST | `/api/categories` | Add category |
| GET | `/api/suppliers` | List suppliers |
| POST | `/api/suppliers` | Add supplier |
| GET | `/api/transactions` | Stock log |

---

## 👤 Made for DBMS Subject – Mini Project
**Shop:** EMart Grocery Store  
**Tech Stack:** Node.js, Express.js, MongoDB, Mongoose, HTML/CSS/JS
