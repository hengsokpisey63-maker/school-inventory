
const requestModel = require("../models/request.model");

// CREATE MONEY REQUEST
const createMoneyRequest = async (req, res) => {
    try {
        const { purpose, amount } = req.body;

        // Validate required fields
        if (!purpose || !amount) {
            return res.status(400).json({
                status: "error",
                message: "Purpose and amount are required."
            });
        }

        // Validate purpose
        if (typeof purpose !== "string" || !purpose.trim()) {
            return res.status(400).json({
                status: "error",
                message: "Purpose must be a valid text."
            });
        }

        // Validate amount
        const moneyAmount = Number(amount);

        if (!Number.isFinite(moneyAmount) || moneyAmount <= 0) {
            return res.status(400).json({
                status: "error",
                message: "Amount must be greater than zero."
            });
        }

        // Determine initial status based on user role
        let status;

        if (req.user.role === "student") {
            status = "pending_education";
        } else if (req.user.role === "teacher") {
            status = "pending_finance";
        } else {
            return res.status(403).json({
                status: "error",
                message: "Only students and teachers can submit money requests."
            });
        }

        // Prepare request data
        const requestData = {
            requester_id: req.user.id,
            purpose: purpose.trim(),
            amount: moneyAmount,
            status
        };

        // Save request
        const newRequest = await requestModel.createMoneyRequest(requestData);

        return res.status(201).json({
            status: "success",
            message: "Money request submitted successfully.",
            data: newRequest
        });

    } catch (error) {
        console.error("Create money request error:", error.message);

        return res.status(500).json({
            status: "error",
            message: "Failed to submit money request."
        });
    }
};

// GET ALL MONEY REQUESTS
const getAllMoneyRequests = async (req, res) => {
    try {
        const requests = await requestModel.getAllMoneyRequests();

        return res.status(200).json({
            status: "success",
            message: "Money requests retrieved successfully.",
            data: requests
        });

    } catch (error) {
        console.error("Get money requests error:", error.message);

        return res.status(500).json({
            status: "error",
            message: "Failed to retrieve money requests."
        });
    }
};

// GET MY MONEY REQUESTS
const getMyMoneyRequests = async (req, res) => {
    try {
        const requests = await requestModel.getMoneyRequestsByUser(req.user.id);

        return res.status(200).json({
            status: "success",
            message: "Your money requests retrieved successfully.",
            data: requests
        });

    } catch (error) {
        console.error("Get my money requests error:", error.message);

        return res.status(500).json({
            status: "error",
            message: "Failed to retrieve your money requests."
        });
    }
};

module.exports = {
    createMoneyRequest,
    getAllMoneyRequests,
    getMyMoneyRequests
};
