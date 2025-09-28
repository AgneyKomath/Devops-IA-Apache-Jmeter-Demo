const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const DB_PATH = path.join(__dirname, "db.json");

function readDB() {
    const raw = fs.readFileSync(DB_PATH, "utf8");
    return JSON.parse(raw);
}

function writeDB(data) {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf8");
}

app.get("/api/products", (req, res) => {
    const db = readDB();
    res.json(db.products);
});

app.post("/api/orders", (req, res) => {
    const db = readDB();
    const order = req.body;
    order.id = db.orders.length ? db.orders[db.orders.length - 1].id + 1 : 1;
    order.date = new Date().toISOString();

    for (const item of order.items) {
        const prod = db.products.find((p) => p.id === item.id);
        if (prod) prod.stock = Math.max(0, prod.stock - item.qty);
    }

    db.orders.push(order);
    writeDB(db);
    res.status(201).json({ status: "ok", orderId: order.id });
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
