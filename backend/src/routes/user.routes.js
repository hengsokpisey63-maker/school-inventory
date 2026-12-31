
const express = require("express");
const router = express.Router();

const userController = require("../controllers/user.controller");
const {
    authenticateToken,
    authorizeRoles
} = require("../middleware/auth.middleware");

// All user-management routes require Admin authentication
router.use(authenticateToken);
router.use(authorizeRoles("admin"));

// Get all users
router.get("/", userController.getAllUsers);

// Get one user
router.get("/:id", userController.getUserById);

// Create a new user
router.post("/", userController.createUser);

// Update user information
router.put("/:id", userController.updateUser);

// Activate or deactivate a user
router.patch("/:id/status", userController.updateUserStatus);

module.exports = router;
