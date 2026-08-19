const express = require("express");
const cors = require("cors");

require("dotenv").config();

const itemRoutes = require("./routes/itemRoutes");
const itemTypeRoutes = require("./routes/itemTypeRoutes");
const purchaseRoutes = require("./routes/purchaseRoutes");

const errorHandler = require("./middleware/errorHandler");

const app = express();


// ------------------------------------
// Middleware
// ------------------------------------

app.use(cors());
app.use(express.json());


// ------------------------------------
// Health check
// ------------------------------------

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Purchase Item Management API is running"
    });
});


// ------------------------------------
// API routes
// ------------------------------------

app.use("/api/items", itemRoutes);
app.use("/api/item-types", itemTypeRoutes);
app.use("/api/purchases", purchaseRoutes);


// ------------------------------------
// 404 handler
// ------------------------------------

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});


// ------------------------------------
// Global error handler
// ------------------------------------

app.use(errorHandler);


// ------------------------------------
// Start server
// ------------------------------------

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});