
const jwt = require("jsonwebtoken");
const authModel = require("../models/auth.model");

// Verify user authentication
const authenticateToken = async (req, res, next) => {
    try {
        // Get token from Authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                status: "error",
                message: "Access denied. Token is required."
            });
        }

        // Extract token
        const token = authHeader.split(" ")[1];

        // Verify JWT token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Find user in database
        const user = await authModel.findUserById(decoded.id);

        if (!user) {
            return res.status(401).json({
                status: "error",
                message: "User not found."
            });
        }

        if (!user.is_active) {
            return res.status(403).json({
                status: "error",
                message: "Your account is inactive."
            });
        }

        // Store user information in request
        req.user = user;

        next();

    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                status: "error",
                message: "Token has expired. Please login again."
            });
        }

        if (error.name === "JsonWebTokenError") {
            return res.status(401).json({
                status: "error",
                message: "Invalid token."
            });
        }

        console.error("Authentication error:", error.message);

        return res.status(500).json({
            status: "error",
            message: "Authentication failed."
        });
    }
};

// Check user role permission
const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                status: "error",
                message: "You do not have permission to access this resource."
            });
        }

        next();
    };
};

// Export both middleware functions
module.exports = {
    authenticateToken,
    authorizeRoles
};
