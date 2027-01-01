
const pool = require("../config/db");

// Get all requests waiting for Education or Finance
const getPendingRequests = async (status) => {
    const result = await pool.query(
        `SELECT
            r.id,
            r.requester_id,
            u.full_name AS requester_name,
            u.email AS requester_email,
            u.role AS requester_role,
            r.request_type,
            r.purpose,
            r.amount,
            r.status,
            r.created_at
         FROM requests r
         JOIN users u ON r.requester_id = u.id
         WHERE r.status = $1
         ORDER BY r.created_at ASC`,
        [status]
    );

    return result.rows;
};

// Get one request by ID
const getRequestById = async (requestId) => {
    const result = await pool.query(
        `SELECT *
         FROM requests
         WHERE id = $1`,
        [requestId]
    );

    return result.rows[0];
};

// Save an approval or rejection decision
const createApproval = async (
    client,
    requestId,
    reviewerId,
    decision,
    comment,
    stage
) => {
    const result = await client.query(
        `INSERT INTO approvals
         (request_id, reviewer_id, decision, comment, approval_stage)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING *`,
        [requestId, reviewerId, decision, comment, stage]
    );

    return result.rows[0];
};

// Update request status
const updateRequestStatus = async (client, requestId, status) => {
    const result = await client.query(
        `UPDATE requests
         SET status = $1, updated_at = CURRENT_TIMESTAMP
         WHERE id = $2
         RETURNING *`,
        [status, requestId]
    );

    return result.rows[0];
};

// Get approval history for one request
const getApprovalHistory = async (requestId) => {
    const result = await pool.query(
        `SELECT
            a.*,
            u.full_name AS reviewer_name,
            u.role AS reviewer_role
         FROM approvals a
         JOIN users u ON a.reviewer_id = u.id
         WHERE a.request_id = $1
         ORDER BY a.decided_at ASC`,
        [requestId]
    );

    return result.rows;
};

module.exports = {
    getPendingRequests,
    getRequestById,
    createApproval,
    updateRequestStatus,
    getApprovalHistory
};
