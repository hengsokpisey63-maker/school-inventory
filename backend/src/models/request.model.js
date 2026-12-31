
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

// Create a material request with its requested items
const createMaterialRequest = async (requestData) => {
    const { requester_id, purpose, status, items } = requestData;

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        // Check that all requested materials exist and are active
        const materialIds = items.map(item => item.material_id);

        const materialsResult = await client.query(
            `SELECT id
             FROM materials
             WHERE id = ANY($1::int[])
             AND is_active = TRUE`,
            [materialIds]
        );

        if (materialsResult.rows.length !== materialIds.length) {
            const error = new Error(
                "One or more materials do not exist or are inactive."
            );
            error.code = "MATERIAL_NOT_AVAILABLE";
            throw error;
        }

        // Create the main request
        const requestResult = await client.query(
            `INSERT INTO requests
             (requester_id, request_type, purpose, amount, status)
             VALUES ($1, 'material', $2, NULL, $3)
             RETURNING *`,
            [requester_id, purpose, status]
        );

        const newRequest = requestResult.rows[0];

        // Save each requested material
        for (const item of items) {
            await client.query(
                `INSERT INTO request_items
                 (request_id, material_id, quantity)
                 VALUES ($1, $2, $3)`,
                [
                    newRequest.id,
                    item.material_id,
                    item.quantity
                ]
            );
        }

        await client.query("COMMIT");

        return newRequest;

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;

    } finally {
        client.release();
    }
};

// Get material requests belonging to one user
const getMaterialRequestsByUser = async (requesterId) => {
    const result = await pool.query(
        `SELECT
            r.id,
            r.requester_id,
            r.request_type,
            r.purpose,
            r.status,
            r.created_at,
            r.updated_at,
            COALESCE(
                json_agg(
                    json_build_object(
                        'material_id', m.id,
                        'material_name', m.name,
                        'quantity', ri.quantity
                    )
                ) FILTER (WHERE ri.id IS NOT NULL),
                '[]'::json
            ) AS items
         FROM requests r
         LEFT JOIN request_items ri ON r.id = ri.request_id
         LEFT JOIN materials m ON ri.material_id = m.id
         WHERE r.requester_id = $1
         AND r.request_type = 'material'
         GROUP BY r.id
         ORDER BY r.created_at DESC`,
        [requesterId]
    );

    return result.rows;
};

module.exports = {
    createMoneyRequest,
    getAllMoneyRequests,
    getMoneyRequestsByUser,
    createMaterialRequest,
    getMaterialRequestsByUser
};
