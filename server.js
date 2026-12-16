const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const DATA_FILE = path.join(__dirname, "bills.json");

const MENU = {
  "Veg biryani": 120,
  "Masala dosa": 60,
  "Tea": 15
};

function readBills() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, "[]");
    }
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  } catch (error) {
    console.error("Could not read bills.json:", error.message);
    return [];
  }
}

function saveBills(bills) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(bills, null, 2));
}

// Create a new bill
app.post("/api/bills", (req, res) => {
  const { studentName, quantities } = req.body;

  if (!studentName || !studentName.trim()) {
    return res.status(400).json({ message: "Student name is required." });
  }

  if (!quantities || typeof quantities !== "object") {
    return res.status(400).json({ message: "Please provide item quantities." });
  }

  try {
    const items = Object.entries(MENU).map(([name, price]) => {
      const quantity = Number(quantities[name] ?? 0);

      if (!Number.isInteger(quantity) || quantity < 0 || quantity > 100) {
        throw new Error(`Invalid quantity for ${name}. Enter a whole number from 0 to 100.`);
      }

      return {
        name,
        price,
        quantity,
        amount: price * quantity
      };
    });

    // At least one item must be ordered.
    if (!items.some(item => item.quantity > 0)) {
      return res.status(400).json({ message: "Please select at least one item." });
    }

    const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
    const gst = Number((subtotal * 0.05).toFixed(2));
    const total = Number((subtotal + gst).toFixed(2));

    const bills = readBills();
    const bill = {
      billId: `ORD-${1001 + bills.length}`,
      studentName: studentName.trim(),
      items: items.filter(item => item.quantity > 0),
      subtotal,
      gst,
      total,
      createdAt: new Date().toISOString()
    };

    bills.push(bill);
    saveBills(bills);

    return res.status(201).json({
      message: "Order saved successfully.",
      bill
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

// Get all saved bills
app.get("/api/bills", (req, res) => {
  res.json(readBills());
});

app.listen(PORT, () => {
  console.log(`Canteen Billing System running at http://localhost:${PORT}`);
});