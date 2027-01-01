
const requestModel = require("../models/request.model");

// CREATE MONEY REQUEST
const createMoneyRequest = async (req, res) => {
    try {
        const { purpose, amount } = req.body;

        if (typeof purpose !== "string" || !purpose.trim() || amount === undefined || amount === null) {
            return res.status(400).json({
                status: "error",
                message: "Purpose and amount are required."
            });
        }

        const moneyAmount = Number(amount);

        if (!Number.isFinite(moneyAmount) || moneyAmount <= 0) {
            return res.status(400).json({
                status: "error",
                message: "Amount must be greater than zero."
            });
        }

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

        const newRequest = await requestModel.createMoneyRequest({
            requester_id: req.user.id,
            purpose: purpose.trim(),
            amount: moneyAmount,
            status
        });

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

// CREATE MATERIAL REQUEST
const createMaterialRequest = async (req, res) => {
    try {
        const { purpose, items } = req.body;

        if (typeof purpose !== "string" || !purpose.trim()) {
            return res.status(400).json({
                status: "error",
                message: "A valid purpose is required."
            });
        }

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                status: "error",
                message: "At least one material item is required."
            });
        }

        const usedMaterialIds = new Set();

        for (const item of items) {
            const materialId = Number(item.material_id);
            const quantity = Number(item.quantity);

            if (
                !Number.isInteger(materialId) ||
                materialId <= 0 ||
                !Number.isInteger(quantity) ||
                quantity <= 0
            ) {
                return res.status(400).json({
                    status: "error",
                    message: "Each item needs a valid material ID and positive integer quantity."
                });
            }

            if (usedMaterialIds.has(materialId)) {
                return res.status(400).json({
                    status: "error",
                    message: "A material can only appear once in a request."
                });
            }

            usedMaterialIds.add(materialId);
        }

        let status;

        if (req.user.role === "student") {
            status = "pending_education";
        } else if (req.user.role === "teacher") {
            status = "pending_finance";
        } else {
            return res.status(403).json({
                status: "error",
                message: "Only students and teachers can submit material requests."
            });
        }

        const newRequest = await requestModel.createMaterialRequest({
            requester_id: req.user.id,
            purpose: purpose.trim(),
            status,
            items: items.map(item => ({
                material_id: Number(item.material_id),
                quantity: Number(item.quantity)
            }))
        });

        return res.status(201).json({
            status: "success",
            message: "Material request submitted successfully.",
            data: newRequest
        });

    } catch (error) {
        console.error("Create material request error:", error.message);

        if (error.code === "MATERIAL_NOT_AVAILABLE") {
            return res.status(400).json({
                status: "error",
                message: error.message
            });
        }

        return res.status(500).json({
            status: "error",
            message: "Failed to submit material request."
        });
    }
};

// GET MY MATERIAL REQUESTS
const getMyMaterialRequests = async (req, res) => {
    try {
        const requests = await requestModel.getMaterialRequestsByUser(req.user.id);

        return res.status(200).json({
            status: "success",
            message: "Your material requests retrieved successfully.",
            data: requests
        });

    } catch (error) {
        console.error("Get my material requests error:", error.message);

        return res.status(500).json({
            status: "error",
            message: "Failed to retrieve your material requests."
        });
    }
};

module.exports = {
    createMoneyRequest,
    getAllMoneyRequests,
    getMyMoneyRequests,
    createMaterialRequest,
    getMyMaterialRequests
};
