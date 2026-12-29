
const express = require("express");

// Import routes
const materialRoutes = require("./routes/material.routes");
const authRoutes = require("./routes/auth.routes");
const requestRoutes = require("./routes/request.routes");

const app = express();

// Middleware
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

// Money request routes
app.use("/api/requests", requestRoutes);

module.exports = app;
