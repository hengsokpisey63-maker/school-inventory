
const bcrypt = require("bcryptjs");
const userModel = require("../models/user.model");

// Only allow these five roles
const allowedRoles = ["student", "teacher", "education", "finance", "admin"];

// Only allow school email addresses
const isValidSchoolEmail = (email) => {
    return /^[^\s@]+@fellow\.passerellesnumeriques\.org$/i.test(email);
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

        if (!full_name || !email || !password || !role) {
            return res.status(400).json({
                status: "error",
                message: "All fields are required"
            });
        }

        if (!isValidSchoolEmail(email)) {
            return res.status(400).json({
                status: "error",
                message: "Please use a valid school email address"
            });
        }

        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                status: "error",
                message: "Invalid user role"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                status: "error",
                message: "Password must contain at least 8 characters"
            });
        }

        const password_hash = await bcrypt.hash(password, 10);

        const user = await userModel.createUser({
            full_name: full_name.trim(),
            email: email.trim().toLowerCase(),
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

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                status: "error",
                message: "Invalid user ID"
            });
        }

        if (!full_name || !email || !role) {
            return res.status(400).json({
                status: "error",
                message: "Full name, email, and role are required"
            });
        }

        if (!isValidSchoolEmail(email)) {
            return res.status(400).json({
                status: "error",
                message: "Please use a valid school email address"
            });
        }

        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                status: "error",
                message: "Invalid user role"
            });
        }

        const user = await userModel.updateUser(id, {
            full_name: full_name.trim(),
            email: email.trim().toLowerCase(),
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

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                status: "error",
                message: "Invalid user ID"
            });
        }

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

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    updateUserStatus
};
