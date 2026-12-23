
const express = require("express");
const pool = require("./config/db");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// ==============================
// 1. Home route
// ==============================
app.get("/", (req, res) => {
    res.send("School Inventory Management System API is running!");
});

// ==============================
// 2. API welcome route
// ==============================
app.get("/api", (req, res) => {
    res.status(200).json({
        message: "Welcome to School Inventory API",
        status: "success"
    });
});

// ==============================
// 3. GET all materials
// ==============================
app.get("/api/materials", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM materials ORDER BY id ASC"
        );

        res.status(200).json({
            status: "success",
            message: "Materials retrieved successfully",
            data: result.rows
        });

    } catch (error) {
        console.error("Error fetching materials:", error.message);

        res.status(500).json({
            status: "error",
            message: "Failed to retrieve materials"
        });
    }
});

// ==============================
// 4. GET one material by ID
// ==============================
app.get("/api/materials/:id", async (req, res) => {
    try {
        // Get ID from URL
        const { id } = req.params;

        // Validate ID
        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                status: "error",
                message: "Invalid material ID"
            });
        }

        // Find material in PostgreSQL
        const result = await pool.query(
            "SELECT * FROM materials WHERE id = $1",
            [id]
        );

        // Check if material exists
        if (result.rows.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "Material not found"
            });
        }

        // Return material information
        res.status(200).json({
            status: "success",
            message: "Material retrieved successfully",
            data: result.rows[0]
        });

    } catch (error) {
        console.error("Error fetching material:", error.message);

        res.status(500).json({
            status: "error",
            message: "Failed to retrieve material"
        });
    }
});

// ==============================
// 5. POST - Add a new material
// ==============================
app.post("/api/materials", async (req, res) => {
    try {
        const {
            name,
            description,
            quantity_on_hand,
            minimum_stock
        } = req.body;

        // Validate required fields
        if (
            typeof name !== "string" ||
            !name.trim() ||
            quantity_on_hand === undefined ||
            quantity_on_hand === null
        ) {
            return res.status(400).json({
                status: "error",
                message: "Material name and quantity are required"
            });
        }

        // Validate quantity
        const quantity = Number(quantity_on_hand);
        const minimum = minimum_stock === undefined
            ? 5
            : Number(minimum_stock);

        if (
            !Number.isInteger(quantity) ||
            quantity < 0 ||
            !Number.isInteger(minimum) ||
            minimum < 0
        ) {
            return res.status(400).json({
                status: "error",
                message: "Quantity and minimum stock must be non-negative integers"
            });
        }

        // Insert material into PostgreSQL
        const result = await pool.query(
            `INSERT INTO materials
            (name, description, quantity_on_hand, minimum_stock)
            VALUES ($1, $2, $3, $4)
            RETURNING *`,
            [
                name.trim(),
                description || null,
                quantity,
                minimum
            ]
        );

        // Send success response
        res.status(201).json({
            status: "success",
            message: "Material added successfully",
            data: result.rows[0]
        });

    } catch (error) {
        console.error("Error adding material:", error.message);

        // Handle duplicate material name
        if (error.code === "23505") {
            return res.status(409).json({
                status: "error",
                message: "This material already exists"
            });
        }

        res.status(500).json({
            status: "error",
            message: "Failed to add material"
        });
    }
});

// ==============================
// 6. Start the server
// ==============================
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
