

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const authModel = require("../models/auth.model");

// REGISTER
const register = async (req, res) => {
    try {
        const { full_name, email, password, role } = req.body;

        // Validate required fields
        if (!full_name || !email || !password || !role) {
            return res.status(400).json({
                status: "error",
                message: "All fields are required"
            });
        }

        // Only students and teachers can register publicly
        if (!["student", "teacher"].includes(role)) {
            return res.status(403).json({
                status: "error",
                message: "You cannot register with this role"
            });
        }

        if (typeof full_name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            password.length < 8) {
            return res.status(400).json({
                status: "error",
                message: "Invalid input or password must be at least 8 characters"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Check whether email already exists
        const existingUser = await authModel.findUserByEmail(normalizedEmail);

        if (existingUser) {
            return res.status(409).json({
                status: "error",
                message: "Email already registered"
            });
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 10);

        // Create user
        const newUser = await authModel.createUser({
            full_name: full_name.trim(),
            email: normalizedEmail,
            password_hash: passwordHash,
            role
        });

        return res.status(201).json({
            status: "success",
            message: "Registration successful",
            data: newUser
        });

    } catch (error) {
        console.error("Registration error:", error.message);

        if (error.code === "23505") {
            return res.status(409).json({
                status: "error",
                message: "Email already registered"
            });
        }

        return res.status(500).json({
            status: "error",
            message: "Registration failed"
        });
    }
};

// LOGIN
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                status: "error",
                message: "Email and password are required"
            });
        }

        // Find user
        const user = await authModel.findUserByEmail(
            email.trim().toLowerCase()
        );

        if (!user) {
            return res.status(401).json({
                status: "error",
                message: "Invalid email or password"
            });
        }

        // Check active account
        if (!user.is_active) {
            return res.status(403).json({
                status: "error",
                message: "Your account is inactive"
            });
        }

        // Compare password
        const passwordMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!passwordMatch) {
            return res.status(401).json({
                status: "error",
                message: "Invalid email or password"
            });
        }

        // Create JWT token
        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1d"
            }
        );

        return res.status(200).json({
            status: "success",
            message: "Login successful",
            token,
            data: {
                id: user.id,
                full_name: user.full_name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login error:", error.message);

        return res.status(500).json({
            status: "error",
            message: "Login failed"
        });
    }
};

module.exports = {
    register,
    login
};
