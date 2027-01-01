
const express = require("express");
const router = express.Router();

const paymentController = require("../controllers/payment.controller");
const {
    authenticateToken,
    authorizeRoles
} = require("../middleware/auth.middleware");

// Finance-only payment routes
router.use(authenticateToken);
router.use(authorizeRoles("finance"));

// Record payment for an approved money request
router.post("/:id", paymentController.recordPayment);

module.exports = router;
