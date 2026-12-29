
const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth.controller");

const {
    authenticateToken,
    authorizeRoles
} = require("../middleware/auth.middleware");

// Login
router.post("/login", authController.login);

// Get current user
router.get("/me", authenticateToken, (req, res) => {
    return res.status(200).json({
        status: "success",
        data: req.user
    });
});

// Temporary Finance-only test
router.get(
    "/finance-test",
    authenticateToken,
    authorizeRoles("finance"),
    (req, res) => {
        return res.status(200).json({
            status: "success",
            message: "Welcome Finance! Access granted."
        });
    }
);

module.exports = router;
