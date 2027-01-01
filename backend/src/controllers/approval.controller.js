
const pool = require("../config/db");
const approvalModel = require("../models/approval.model");

// GET PENDING REQUESTS FOR EDUCATION
const getEducationRequests = async (req, res) => {
    try {
        const requests = await approvalModel.getPendingRequests(
            "pending_education"
        );

        return res.status(200).json({
            status: "success",
            message: "Education requests retrieved successfully.",
            data: requests
        });
    } catch (error) {
        console.error("Get education requests error:", error.message);

        return res.status(500).json({
            status: "error",
            message: "Failed to retrieve Education requests."
        });
    }
};

// GET PENDING REQUESTS FOR FINANCE
const getFinanceRequests = async (req, res) => {
    try {
        const requests = await approvalModel.getPendingRequests(
            "pending_finance"
        );

        return res.status(200).json({
            status: "success",
            message: "Finance requests retrieved successfully.",
            data: requests
        });
    } catch (error) {
        console.error("Get Finance requests error:", error.message);

        return res.status(500).json({
            status: "error",
            message: "Failed to retrieve Finance requests."
        });
    }
};

// EDUCATION FORWARDS OR REJECTS STUDENT REQUESTS
const educationDecision = async (req, res) => {
    const requestId = Number(req.params.id);
    const { decision, comment } = req.body || {};

    if (!Number.isInteger(requestId) || requestId <= 0) {
        return res.status(400).json({
            status: "error",
            message: "Invalid request ID."
        });
    }

    if (!["approved", "rejected"].includes(decision)) {
        return res.status(400).json({
            status: "error",
            message: "Decision must be approved or rejected."
        });
    }

    if (
        decision === "rejected" &&
        (typeof comment !== "string" || !comment.trim())
    ) {
        return res.status(400).json({
            status: "error",
            message: "A rejection reason is required."
        });
    }

    let client;
    let transactionStarted = false;

    try {
        client = await pool.connect();

        await client.query("BEGIN");
        transactionStarted = true;

        // Get request and its requester's role.
        const result = await client.query(
            `SELECT r.*, u.role AS requester_role
             FROM requests r
             JOIN users u ON r.requester_id = u.id
             WHERE r.id = $1
             FOR UPDATE OF r`,
            [requestId]
        );

        if (result.rows.length === 0) {
            await client.query("ROLLBACK");
            transactionStarted = false;

            return res.status(404).json({
                status: "error",
                message: "Request not found."
            });
        }

        const currentRequest = result.rows[0];

        // Education can review Student requests only.
        if (
            Number(currentRequest.requester_id) === Number(req.user.id) ||
            currentRequest.requester_role !== "student" ||
            !["money", "material"].includes(currentRequest.request_type) ||
            currentRequest.status !== "pending_education"
        ) {
            await client.query("ROLLBACK");
            transactionStarted = false;

            return res.status(400).json({
                status: "error",
                message: "This request cannot be reviewed by Education."
            });
        }

        const newStatus =
            decision === "approved"
                ? "pending_finance"
                : "rejected_education";

        const approval = await approvalModel.createApproval(
            client,
            requestId,
            req.user.id,
            decision,
            typeof comment === "string" ? comment.trim() : null,
            "education"
        );

        const updatedRequest = await approvalModel.updateRequestStatus(
            client,
            requestId,
            newStatus
        );

        await client.query("COMMIT");
        transactionStarted = false;

        return res.status(200).json({
            status: "success",
            message: decision === "approved"
                ? "Request forwarded to Finance successfully."
                : "Request rejected by Education.",
            data: {
                request: updatedRequest,
                approval
            }
        });

    } catch (error) {
        if (client && transactionStarted) {
            try {
                await client.query("ROLLBACK");
            } catch (rollbackError) {
                console.error("Education rollback error:", rollbackError.message);
            }
        }

        console.error("Education decision error:", error.message);

        return res.status(500).json({
            status: "error",
            message: "Failed to process Education decision."
        });
    } finally {
        if (client) {
            client.release();
        }
    }
};

// FINANCE APPROVES OR REJECTS REQUESTS
const financeDecision = async (req, res) => {
    const requestId = Number(req.params.id);
    const { decision, comment } = req.body || {};

    if (!Number.isInteger(requestId) || requestId <= 0) {
        return res.status(400).json({
            status: "error",
            message: "Invalid request ID."
        });
    }

    if (!["approved", "rejected"].includes(decision)) {
        return res.status(400).json({
            status: "error",
            message: "Decision must be approved or rejected."
        });
    }

    if (
        decision === "rejected" &&
        (typeof comment !== "string" || !comment.trim())
    ) {
        return res.status(400).json({
            status: "error",
            message: "A rejection reason is required."
        });
    }

    let client;
    let transactionStarted = false;

    try {
        client = await pool.connect();

        await client.query("BEGIN");
        transactionStarted = true;

        const result = await client.query(
            `SELECT r.*, u.role AS requester_role
             FROM requests r
             JOIN users u ON r.requester_id = u.id
             WHERE r.id = $1
             FOR UPDATE OF r`,
            [requestId]
        );

        if (result.rows.length === 0) {
            await client.query("ROLLBACK");
            transactionStarted = false;

            return res.status(404).json({
                status: "error",
                message: "Request not found."
            });
        }

        const currentRequest = result.rows[0];

        // Finance reviews requests forwarded by Education
        // and requests submitted directly by Teachers.
        if (
            Number(currentRequest.requester_id) === Number(req.user.id) ||
            !["student", "teacher"].includes(currentRequest.requester_role) ||
            currentRequest.status !== "pending_finance" ||
            !["money", "material"].includes(currentRequest.request_type)
        ) {
            await client.query("ROLLBACK");
            transactionStarted = false;

            return res.status(400).json({
                status: "error",
                message: "This request cannot be reviewed by Finance."
            });
        }

        const newStatus =
            decision === "approved"
                ? "approved"
                : "rejected_finance";

        const approval = await approvalModel.createApproval(
            client,
            requestId,
            req.user.id,
            decision,
            typeof comment === "string" ? comment.trim() : null,
            "finance"
        );

        const updatedRequest = await approvalModel.updateRequestStatus(
            client,
            requestId,
            newStatus
        );

        await client.query("COMMIT");
        transactionStarted = false;

        return res.status(200).json({
            status: "success",
            message: decision === "approved"
                ? "Request approved by Finance."
                : "Request rejected by Finance.",
            data: {
                request: updatedRequest,
                approval
            }
        });

    } catch (error) {
        if (client && transactionStarted) {
            try {
                await client.query("ROLLBACK");
            } catch (rollbackError) {
                console.error("Finance rollback error:", rollbackError.message);
            }
        }

        console.error("Finance decision error:", error.message);

        return res.status(500).json({
            status: "error",
            message: "Failed to process Finance decision."
        });
    } finally {
        if (client) {
            client.release();
        }
    }
};

// GET APPROVAL HISTORY
const getApprovalHistory = async (req, res) => {
    const requestId = Number(req.params.id);

    if (!Number.isInteger(requestId) || requestId <= 0) {
        return res.status(400).json({
            status: "error",
            message: "Invalid request ID."
        });
    }

    try {
        const request = await approvalModel.getRequestById(requestId);

        if (!request) {
            return res.status(404).json({
                status: "error",
                message: "Request not found."
            });
        }

        const history = await approvalModel.getApprovalHistory(requestId);

        return res.status(200).json({
            status: "success",
            message: "Approval history retrieved successfully.",
            data: history
        });
    } catch (error) {
        console.error("Approval history error:", error.message);

        return res.status(500).json({
            status: "error",
            message: "Failed to retrieve approval history."
        });
    }
};

module.exports = {
    getEducationRequests,
    getFinanceRequests,
    educationDecision,
    financeDecision,
    getApprovalHistory
};
