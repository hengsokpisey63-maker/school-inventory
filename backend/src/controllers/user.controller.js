
const bcrypt = require("bcryptjs");
const userModel = require("../models/user.model");

// Allow these five user roles
const allowedRoles = ["student", "teacher", "education", "finance", "admin"];

// Validate general email addresses, including Gmail and school emails
const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// Get all users
const getAllUsers = async (req, res) => {
    try {
        const users = await userModel.getAllUsers();

        return res.status(200).json({
            status: "success",
            data: users
        });
    } catch (error) {
        console.error("Get users error:", error.message);

        return res.status(500).json({
            status: "error",
            message: "Failed to retrieve users"
        });
    }
};

// Get one user by ID
const getUserById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                status: "error",
                message: "Invalid user ID"
            });
        }

        const user = await userModel.getUserById(id);

        if (!user) {
            return res.status(404).json({
                status: "error",
                message: "User not found"
            });
        }

        return res.status(200).json({
            status: "success",
            data: user
        });
    } catch (error) {
        console.error("Get user error:", error.message);

        return res.status(500).json({
            status: "error",
            message: "Failed to retrieve user"
        });
    }
};

// Create a new user
const createUser = async (req, res) => {
    try {
        const { full_name, email, password, role } = req.body;

        // Check required fields
        if (
            typeof full_name !== "string" ||
            !full_name.trim() ||
            typeof email !== "string" ||
            !email.trim() ||
            typeof password !== "string" ||
            !password ||
            typeof role !== "string" ||
            !role
        ) {
            return res.status(400).json({
                status: "error",
                message: "All fields are required"
            });
        }

        const cleanName = full_name.trim();
        const cleanEmail = email.trim().toLowerCase();

        // Validate full name
        if (cleanName.length > 100) {
            return res.status(400).json({
                status: "error",
                message: "Full name must not exceed 100 characters"
            });
        }

        // Validate email
        if (!isValidEmail(cleanEmail)) {
            return res.status(400).json({
                status: "error",
                message: "Please provide a valid email address"
            });
        }

        // Validate role
        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                status: "error",
                message: "Invalid user role"
            });
        }

        // Validate password
        if (password.length < 8) {
            return res.status(400).json({
                status: "error",
                message: "Password must contain at least 8 characters"
            });
        }

        // Hash password before saving
        const password_hash = await bcrypt.hash(password, 10);

        const user = await userModel.createUser({
            full_name: cleanName,
            email: cleanEmail,
            password_hash,
            role
        });

        return res.status(201).json({
            status: "success",
            message: "User created successfully",
            data: user
        });
    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({
                status: "error",
                message: "Email already exists"
            });
        }

        console.error("Create user error:", error.message);

        return res.status(500).json({
            status: "error",
            message: "Failed to create user"
        });
    }
};

// Update user information
const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { full_name, email, role } = req.body;

        // Validate user ID
        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                status: "error",
                message: "Invalid user ID"
            });
        }

        // Check required fields
        if (
            typeof full_name !== "string" ||
            !full_name.trim() ||
            typeof email !== "string" ||
            !email.trim() ||
            typeof role !== "string" ||
            !role
        ) {
            return res.status(400).json({
                status: "error",
                message: "Full name, email, and role are required"
            });
        }

        const cleanName = full_name.trim();
        const cleanEmail = email.trim().toLowerCase();

        // Validate full name
        if (cleanName.length > 100) {
            return res.status(400).json({
                status: "error",
                message: "Full name must not exceed 100 characters"
            });
        }

        // Validate email
        if (!isValidEmail(cleanEmail)) {
            return res.status(400).json({
                status: "error",
                message: "Please provide a valid email address"
            });
        }

        // Validate role
        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                status: "error",
                message: "Invalid user role"
            });
        }

        const user = await userModel.updateUser(id, {
            full_name: cleanName,
            email: cleanEmail,
            role
        });

        if (!user) {
            return res.status(404).json({
                status: "error",
                message: "User not found"
            });
        }

        return res.status(200).json({
            status: "success",
            message: "User updated successfully",
            data: user
        });
    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({
                status: "error",
                message: "Email already exists"
            });
        }

        console.error("Update user error:", error.message);

        return res.status(500).json({
            status: "error",
            message: "Failed to update user"
        });
    }
};

// Activate or deactivate a user
const updateUserStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { is_active } = req.body;

        // Validate user ID
        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                status: "error",
                message: "Invalid user ID"
            });
        }

        // Validate account status
        if (typeof is_active !== "boolean") {
            return res.status(400).json({
                status: "error",
                message: "is_active must be true or false"
            });
        }

        const user = await userModel.updateUserStatus(id, is_active);

        if (!user) {
            return res.status(404).json({
                status: "error",
                message: "User not found"
            });
        }

        return res.status(200).json({
            status: "success",
            message: "User status updated successfully",
            data: user
        });
    } catch (error) {
        console.error("Update user status error:", error.message);

        return res.status(500).json({
            status: "error",
            message: "Failed to update user status"
        });
    }
};

// Export controller functions
module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    updateUserStatus
};
