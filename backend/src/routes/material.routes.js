
const express = require("express");

const router = express.Router();

// Import material controller
const materialController = require("../controllers/material.controller");

// Import authentication middleware
const {
    authenticateToken,
    authorizeRoles
} = require("../middleware/auth.middleware");

// All material routes require authentication
router.use(authenticateToken);

// GET - Retrieve all materials
// All logged-in users can view materials
router.get(
    "/",
    materialController.getAllMaterials
);

// GET - Retrieve one material by ID
// All logged-in users can view material details
router.get(
    "/:id",
    materialController.getMaterialById
);

// POST - Add a new material
// Only Finance can add materials
router.post(
    "/",
    authorizeRoles("finance"),
    materialController.createMaterial
);

// PUT - Update an existing material
// Only Finance can update materials
router.put(
    "/:id",
    authorizeRoles("finance"),
    materialController.updateMaterial
);

// Export router
module.exports = router;
