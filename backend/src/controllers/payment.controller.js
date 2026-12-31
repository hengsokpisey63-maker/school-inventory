
const paymentModel = require("../models/payment.model");

// Record a payment
const recordPayment = async (req, res) => {
    try {
        const requestId = Number(req.params.id);
        const financeUserId = req.user.id;
        const { note } = req.body;

        if (!Number.isInteger(requestId) || requestId <= 0) {
            return res.status(400).json({
                status: "error",
                message: "Invalid request ID."
            });
        }

        const payment = await paymentModel.recordPayment(
            requestId,
            financeUserId,
            note || null
        );

        return res.status(201).json({
            status: "success",
            message: "Payment recorded successfully.",
            data: payment
        });

    } catch (error) {
        console.error("Payment error:", error.message);

        const statusCode = error.message === "Request not found."
            ? 404
            : 400;

        return res.status(statusCode).json({
            status: "error",
            message: error.message
        });
    }
};

module.exports = {
    recordPayment
};
