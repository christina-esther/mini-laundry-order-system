const express = require("express");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(cors());
app.use(express.json());

// ─── In-Memory Store ──────────────────────────────────────────────────────────
let orders = [];

// ─── Garment Price Config ─────────────────────────────────────────────────────
const GARMENT_PRICES = {
  Shirt: 40,
  Pants: 60,
  Saree: 120,
  Jacket: 150,
  "Bed Sheet": 80,
  Kurta: 50,
  Suit: 200,
  Dress: 100,
  "T-Shirt": 35,
  Blazer: 180,
};

const ORDER_STATUSES = ["RECEIVED", "PROCESSING", "READY", "DELIVERED"];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function generateOrderId() {
  const prefix = "DRY";
  const num = String(orders.length + 1001).slice(-4);
  return `${prefix}-${num}`;
}

function calculateBill(garments) {
  return garments.reduce((total, g) => {
    const price = GARMENT_PRICES[g.type] || g.pricePerItem || 0;
    return total + price * g.quantity;
  }, 0);
}

function estimatedDelivery() {
  const d = new Date();
  d.setDate(d.getDate() + 3);
  return d.toISOString().split("T")[0];
}

// ─── Routes ───────────────────────────────────────────────────────────────────

// GET /garments — return price list
app.get("/garments", (req, res) => {
  res.json({ garments: GARMENT_PRICES });
});

// POST /orders — create new order
app.post("/orders", (req, res) => {
  const { customerName, phoneNumber, garments } = req.body;

  if (!customerName || !phoneNumber || !garments || !garments.length) {
    return res.status(400).json({ error: "Missing required fields: customerName, phoneNumber, garments" });
  }

  // Validate garments
  for (const g of garments) {
    if (!g.type || !g.quantity || g.quantity < 1) {
      return res.status(400).json({ error: "Each garment needs a type and quantity >= 1" });
    }
  }

  const enrichedGarments = garments.map((g) => ({
    type: g.type,
    quantity: g.quantity,
    pricePerItem: GARMENT_PRICES[g.type] || g.pricePerItem || 0,
  }));

  const totalBill = calculateBill(enrichedGarments);
  const order = {
    id: uuidv4(),
    orderId: generateOrderId(),
    customerName: customerName.trim(),
    phoneNumber: phoneNumber.trim(),
    garments: enrichedGarments,
    totalBill,
    status: "RECEIVED",
    estimatedDelivery: estimatedDelivery(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  orders.push(order);
  res.status(201).json({ message: "Order created successfully", order });
});

// GET /orders — list all orders with optional filters
app.get("/orders", (req, res) => {
  const { status, name, phone, garment } = req.query;
  let filtered = [...orders];

  if (status) {
    filtered = filtered.filter((o) => o.status === status.toUpperCase());
  }
  if (name) {
    filtered = filtered.filter((o) =>
      o.customerName.toLowerCase().includes(name.toLowerCase())
    );
  }
  if (phone) {
    filtered = filtered.filter((o) => o.phoneNumber.includes(phone));
  }
  if (garment) {
    filtered = filtered.filter((o) =>
      o.garments.some((g) => g.type.toLowerCase().includes(garment.toLowerCase()))
    );
  }

  res.json({ total: filtered.length, orders: filtered });
});

// GET /orders/:orderId — get single order
app.get("/orders/:orderId", (req, res) => {
  const order = orders.find(
    (o) => o.orderId === req.params.orderId || o.id === req.params.orderId
  );
  if (!order) return res.status(404).json({ error: "Order not found" });
  res.json(order);
});

// PATCH /orders/:orderId/status — update order status
app.patch("/orders/:orderId/status", (req, res) => {
  const { status } = req.body;
  if (!status || !ORDER_STATUSES.includes(status.toUpperCase())) {
    return res.status(400).json({
      error: `Invalid status. Must be one of: ${ORDER_STATUSES.join(", ")}`,
    });
  }

  const order = orders.find(
    (o) => o.orderId === req.params.orderId || o.id === req.params.orderId
  );
  if (!order) return res.status(404).json({ error: "Order not found" });

  order.status = status.toUpperCase();
  order.updatedAt = new Date().toISOString();
  res.json({ message: "Status updated", order });
});

// DELETE /orders/:orderId — delete an order
app.delete("/orders/:orderId", (req, res) => {
  const idx = orders.findIndex(
    (o) => o.orderId === req.params.orderId || o.id === req.params.orderId
  );
  if (idx === -1) return res.status(404).json({ error: "Order not found" });
  orders.splice(idx, 1);
  res.json({ message: "Order deleted" });
});

// GET /dashboard — stats
app.get("/dashboard", (req, res) => {
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalBill, 0);

  const ordersPerStatus = ORDER_STATUSES.reduce((acc, s) => {
    acc[s] = orders.filter((o) => o.status === s).length;
    return acc;
  }, {});

  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const topGarments = {};
  orders.forEach((o) => {
    o.garments.forEach((g) => {
      topGarments[g.type] = (topGarments[g.type] || 0) + g.quantity;
    });
  });

  res.json({
    totalOrders,
    totalRevenue,
    ordersPerStatus,
    recentOrders,
    topGarments,
  });
});

// ─── Seed Data (for demo) ─────────────────────────────────────────────────────
function seedData() {
  const sampleOrders = [
    {
      customerName: "Priya Sharma",
      phoneNumber: "9876543210",
      garments: [
        { type: "Saree", quantity: 2 },
        { type: "Shirt", quantity: 3 },
      ],
    },
    {
      customerName: "Rahul Mehta",
      phoneNumber: "9123456789",
      garments: [
        { type: "Suit", quantity: 1 },
        { type: "Shirt", quantity: 2 },
      ],
    },
    {
      customerName: "Anjali Desai",
      phoneNumber: "9988776655",
      garments: [
        { type: "Dress", quantity: 1 },
        { type: "Kurta", quantity: 3 },
      ],
    },
    {
      customerName: "Vikram Joshi",
      phoneNumber: "9001234567",
      garments: [{ type: "Jacket", quantity: 1 }, { type: "Pants", quantity: 2 }],
    },
  ];

  const statuses = ["RECEIVED", "PROCESSING", "READY", "DELIVERED"];

  sampleOrders.forEach((s, i) => {
    const enriched = s.garments.map((g) => ({
      type: g.type,
      quantity: g.quantity,
      pricePerItem: GARMENT_PRICES[g.type],
    }));
    orders.push({
      id: uuidv4(),
      orderId: `DRY-100${i + 1}`,
      customerName: s.customerName,
      phoneNumber: s.phoneNumber,
      garments: enriched,
      totalBill: calculateBill(enriched),
      status: statuses[i],
      estimatedDelivery: estimatedDelivery(),
      createdAt: new Date(Date.now() - i * 86400000).toISOString(),
      updatedAt: new Date().toISOString(),
    });
  });
}

seedData();

// ─── Start ────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🧺 Laundry API running on http://localhost:${PORT}`));
