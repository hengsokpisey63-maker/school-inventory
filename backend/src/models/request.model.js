
const pool = require("../config/db");

// Create a new money request
const createMoneyRequest = async (requestData) => {
    const { requester_id, purpose, amount, status } = requestData;

    const result = await pool.query(
        `INSERT INTO requests
         (requester_id, request_type, purpose, amount, status)
         VALUES ($1, 'money', $2, $3, $4)
         RETURNING *`,
        [requester_id, purpose, amount, status]
    );

    return result.rows[0];
};

// Get all money requests
const getAllMoneyRequests = async () => {
    const result = await pool.query(
        `SELECT
            r.id,
            r.requester_id,
            u.full_name AS requester_name,
            u.email AS requester_email,
            u.role AS requester_role,
            r.purpose,
            r.amount,
            r.status,
            r.created_at,
            r.updated_at
         FROM requests r
         JOIN users u ON r.requester_id = u.id
         WHERE r.request_type = 'money'
         ORDER BY r.created_at DESC`
    );

    return result.rows;
};

// Get money requests belonging to one user
const getMoneyRequestsByUser = async (requesterId) => {
    const result = await pool.query(
        `SELECT *
         FROM requests
         WHERE requester_id = $1
         AND request_type = 'money'
         ORDER BY created_at DESC`,
        [requesterId]
    );

    return result.rows;
};

module.exports = {
    createMoneyRequest,
    getAllMoneyRequests,
    getMoneyRequestsByUser
};
