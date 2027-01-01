
const express = require("express");
const cors = require("cors");

// Import routes
const materialRoutes = require("./routes/material.routes");
const authRoutes = require("./routes/auth.routes");
const requestRoutes = require("./routes/request.routes");
const userRoutes = require("./routes/user.routes");
const approvalRoutes = require("./routes/approval.routes");
const paymentRoutes = require("./routes/payment.routes");
const stockRoutes = require("./routes/stock.routes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("School Inventory Management System API is running!");
});

// API welcome route
app.get("/api", (req, res) => {
    res.status(200).json({
        message: "Welcome to School Inventory API",
        status: "success"
    });
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Materials routes
app.use("/api/materials", materialRoutes);

// Money and material request routes
app.use("/api/requests", requestRoutes);

// User Management routes (Admin only)
app.use("/api/users", userRoutes);

// Approval Workflow routes
app.use("/api/approvals", approvalRoutes);

// Payment Management routes (Finance only)
app.use("/api/payments", paymentRoutes);

// Stock Management routes (Finance only)
app.use("/api/stock", stockRoutes);

module.exports = app;
