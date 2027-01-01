
const pool = require("../config/db");

// Record payment for an approved money request
const recordPayment = async (requestId, financeUserId, note = null) => {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        // Find and lock the request
        const requestResult = await client.query(
            `SELECT *
             FROM requests
             WHERE id = $1
             FOR UPDATE`,
            [requestId]
        );

        if (requestResult.rows.length === 0) {
            throw new Error("Request not found.");
        }

        const request = requestResult.rows[0];

        // Only approved money requests can be paid
        if (request.request_type !== "money") {
            throw new Error("This is not a money request.");
        }

        if (request.status !== "approved") {
            throw new Error("Only approved requests can be paid.");
        }

        // Check for an existing payment
        const existingPayment = await client.query(
            `SELECT id
             FROM money_transactions
             WHERE request_id = $1`,
            [requestId]
        );

        if (existingPayment.rows.length > 0) {
            throw new Error("This request has already been paid.");
        }

        // Record the payment using the approved request amount
        const paymentResult = await client.query(
            `INSERT INTO money_transactions
             (request_id, paid_by, amount_paid, note)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [requestId, financeUserId, request.amount, note]
        );

        // Update request status
        await client.query(
            `UPDATE requests
             SET status = 'paid',
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $1`,
            [requestId]
        );

        await client.query("COMMIT");

        return paymentResult.rows[0];

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;

    } finally {
        client.release();
    }
};

module.exports = {
    recordPayment
};
