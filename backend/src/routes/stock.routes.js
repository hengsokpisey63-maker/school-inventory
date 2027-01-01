
const express = require("express");
const router = express.Router();

const stockController = require("../controllers/stock.controller");

const {
    authenticateToken,
    authorizeRoles
} = require("../middleware/auth.middleware");

// Require login for all stock routes
router.use(authenticateToken);

// Finance can manage stock
router.use(authorizeRoles("finance"));

// Add new stock
router.post("/in/:id", stockController.addStock);

// Issue materials for an approved request
router.post("/issue/:id", stockController.issueMaterials);

// View stock movement history
router.get("/history", stockController.getStockHistory);

module.exports = router;
