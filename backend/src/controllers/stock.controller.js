
const stockModel = require("../models/stock.model");

// 1. Add stock into inventory
const addStock = async (req, res) => {
    try {
        const materialId = Number(req.params.id);
        const quantity = Number(req.body.quantity);
        const { note } = req.body;

        if (!Number.isInteger(materialId) || materialId <= 0) {
            return res.status(400).json({
                status: "error",
                message: "Invalid material ID."
            });
        }

        if (!Number.isInteger(quantity) || quantity <= 0) {
            return res.status(400).json({
                status: "error",
                message: "Quantity must be a positive integer."
            });
        }

        const material = await stockModel.addStock(
            materialId,
            quantity,
            req.user.id,
            note || null
        );

        return res.status(200).json({
            status: "success",
            message: "Stock added successfully.",
            data: material
        });

    } catch (error) {
        console.error("Add stock error:", error.message);

        const statusCode = error.message === "Material not found or inactive."
            ? 404
            : 400;

        return res.status(statusCode).json({
            status: "error",
            message: error.message
        });
    }
};

// 2. Issue materials for an approved request
const issueMaterials = async (req, res) => {
    try {
        const requestId = Number(req.params.id);
        const { note } = req.body;

        if (!Number.isInteger(requestId) || requestId <= 0) {
            return res.status(400).json({
                status: "error",
                message: "Invalid request ID."
            });
        }

        const result = await stockModel.issueMaterials(
            requestId,
            req.user.id,
            note || null
        );

        return res.status(200).json({
            status: "success",
            message: "Materials issued successfully.",
            data: result
        });

    } catch (error) {
        console.error("Issue materials error:", error.message);

        const statusCode = error.message === "Request not found."
            ? 404
            : 400;

        return res.status(statusCode).json({
            status: "error",
            message: error.message
        });
    }
};

// 3. View stock movement history
const getStockHistory = async (req, res) => {
    try {
        const history = await stockModel.getStockHistory();

        return res.status(200).json({
            status: "success",
            message: "Stock history retrieved successfully.",
            data: history
        });

    } catch (error) {
        console.error("Stock history error:", error.message);

        return res.status(500).json({
            status: "error",
            message: "Failed to retrieve stock history."
        });
    }
};

module.exports = {
    addStock,
    issueMaterials,
    getStockHistory
};
