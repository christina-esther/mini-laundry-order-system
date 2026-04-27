# 🧺 CleanTrack — Mini Laundry Order Management System

> Built using an **AI-first development approach** (ChatGPT / Claude)

A lightweight dry cleaning order management system built with **Node.js/Express (backend)** and **vanilla HTML/CSS/JS (frontend)**.

---

## 🎥 Demo

📹 Video Demo: https://www.loom.com/share/1dfffa6634994ced80279ed0309c1541

This demo showcases:

* Creating a new laundry order
* Viewing and filtering orders
* Updating order status
* Dashboard analytics (total orders, revenue, status breakdown)

> Backend runs on port 4000 and is connected to the frontend UI.

---

## ⚡ Quick Test (For Evaluators)

1. Start backend:

```bash
cd backend
npm install
npm start
```

2. Open frontend:

* On Windows:

```bash
start frontend/index.html
```

* Or simply double-click `frontend/index.html`

3. Test flow:

* Create Order → View Orders → Update Status → Check Dashboard

---

## 🛠️ Setup Instructions

### Prerequisites

* Node.js v16+
* npm

---

### 1. Clone the repository

```bash
git clone https://github.com/Christinaesther/Mini-Laundry-Order-Management-System.git
cd Mini-Laundry-Order-Management-System
```

---

### 2. Start the backend

```bash
cd backend
npm install
npm start
```

👉 **Base URL:** http://localhost:4000

---

### 3. Open the frontend

```bash
start frontend/index.html
```

> The backend auto-seeds demo orders for quick testing.

---

## 🚀 Features Implemented

### ✅ Core Features

#### 1. Create Order

* Customer name & phone
* Multiple garments (type + quantity)
* Auto bill calculation
* Unique Order ID (e.g., `DRY-1001`)

---

#### 2. Order Status Management

Statuses:

* RECEIVED

* PROCESSING

* READY

* DELIVERED

* Inline status update from UI

---

#### 3. View Orders

* List all orders
* Filters:

  * Customer name
  * Phone number
  * Status
  * Garment type

---

#### 4. Dashboard

* Total orders
* Total revenue
* Orders per status (bar visualization)
* Recent orders list

---

## ⭐ Bonus Features

* Simple frontend UI (no build tools required)
* Estimated delivery date (3 days)
* Order detail modal
* Seed data for demo
* Garment-based filtering
* Clean UI with dynamic updates

---

## 🔌 API Reference

| Method | Endpoint                  | Description      |
| ------ | ------------------------- | ---------------- |
| GET    | `/garments`               | Get price list   |
| POST   | `/orders`                 | Create order     |
| GET    | `/orders`                 | List orders      |
| GET    | `/orders/:orderId`        | Get single order |
| PATCH  | `/orders/:orderId/status` | Update status    |
| DELETE | `/orders/:orderId`        | Delete order     |
| GET    | `/dashboard`              | Dashboard stats  |

---

### 🔍 Query Parameters (GET /orders)

* `?name=Priya`
* `?phone=9876`
* `?status=READY`
* `?garment=Saree`

---

### 📥 Create Order Request

```json
{
  "customerName": "Priya Sharma",
  "phoneNumber": "9876543210",
  "garments": [
    { "type": "Saree", "quantity": 2 },
    { "type": "Shirt", "quantity": 3 }
  ]
}
```

---

### 📤 Response

```json
{
  "message": "Order created successfully",
  "order": {
    "orderId": "DRY-1005",
    "totalBill": 360,
    "estimatedDelivery": "2024-02-05",
    "status": "RECEIVED"
  }
}
```

---

## 💰 Garment Prices

| Garment   | Price (₹) |
| --------- | --------- |
| T-Shirt   | 35        |
| Shirt     | 40        |
| Kurta     | 50        |
| Pants     | 60        |
| Bed Sheet | 80        |
| Dress     | 100       |
| Saree     | 120       |
| Jacket    | 150       |
| Blazer    | 180       |
| Suit      | 200       |

---

## 🤖 AI Usage Report

### 🔹 Tools Used

* ChatGPT
* Claude (Anthropic)

---

### 🔹 How AI Was Used

#### 1. Backend Development

**Prompt:**

> Build a Node.js Express API for laundry order system with CRUD, filtering, and dashboard.

**AI Helped With:**

* Initial API structure
* Routing and endpoints
* Billing logic
* Status management

**Improvements Made:**

* Added estimated delivery date
* Improved order ID format (sequential DRY-XXXX)
* Added garment filtering
* Fixed validation issues

---

#### 2. Frontend UI

**Prompt:**

> Build a simple HTML/CSS/JS UI for dashboard, order creation, and order listing.

**Improvements Made:**

* Fixed UI bugs
* Improved event handling
* Corrected status updates
* Improved UX consistency

---

#### 3. README & Documentation

* Generated structure using AI
* Refined manually for clarity and accuracy

---

### ⚠️ What AI Got Wrong

* Used random order IDs (fixed)
* Missed CORS setup (added manually)
* Incomplete filtering logic
* Minor UI interaction bugs

---

## ⚖️ Tradeoffs

### ❌ Skipped

* Database (used in-memory storage)
* Authentication system
* Advanced validation

---

### 🔮 Future Improvements

* MongoDB / PostgreSQL integration
* Authentication (JWT)
* Notifications (SMS/WhatsApp)
* PDF bill generation
* Deployment (Render / Vercel)

---

## 📁 Project Structure

```
Mini-Laundry-Order-Management-System/
├── backend/
│   ├── server.js
│   └── package.json
├── frontend/
│   └── index.html
├── laundry-api.postman_collection.json
└── README.md
```

---

## ✅ Conclusion

This project demonstrates a practical implementation of a laundry management system using an **AI-first development approach**, focusing on rapid development, clean structure, and functional completeness.

The project emphasizes rapid development using AI while maintaining code quality, clarity, and real-world usability.

---
