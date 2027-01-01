
const pool = require("../config/db");

// 1. Add stock into inventory
const addStock = async (materialId, quantity, financeUserId, note = null) => {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const materialResult = await client.query(
            `SELECT * FROM materials
             WHERE id = $1 AND is_active = TRUE
             FOR UPDATE`,
            [materialId]
        );

        if (materialResult.rows.length === 0) {
            throw new Error("Material not found or inactive.");
        }

        const result = await client.query(
            `UPDATE materials
             SET quantity_on_hand = quantity_on_hand + $1,
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $2
             RETURNING *`,
            [quantity, materialId]
        );

        await client.query(
            `INSERT INTO stock_movements
             (material_id, movement_type, quantity, note, performed_by)
             VALUES ($1, 'stock_in', $2, $3, $4)`,
            [materialId, quantity, note, financeUserId]
        );

        await client.query("COMMIT");

        return result.rows[0];

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;

    } finally {
        client.release();
    }
};

// 2. Issue materials for an approved material request
const issueMaterials = async (requestId, financeUserId, note = null) => {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const requestResult = await client.query(
            `SELECT * FROM requests
             WHERE id = $1
             FOR UPDATE`,
            [requestId]
        );

        if (requestResult.rows.length === 0) {
            throw new Error("Request not found.");
        }

        const request = requestResult.rows[0];

        if (request.request_type !== "material") {
            throw new Error("This is not a material request.");
        }

        if (request.status !== "approved") {
            throw new Error("Only approved material requests can be fulfilled.");
        }

        const itemsResult = await client.query(
            `SELECT ri.material_id, ri.quantity, m.name,
                    m.quantity_on_hand, m.is_active
             FROM request_items ri
             JOIN materials m ON ri.material_id = m.id
             WHERE ri.request_id = $1
             ORDER BY ri.material_id
             FOR UPDATE OF m`,
            [requestId]
        );

        if (itemsResult.rows.length === 0) {
            throw new Error("No materials found in this request.");
        }

        // Check stock availability before deducting anything
        for (const item of itemsResult.rows) {
            if (!item.is_active) {
                throw new Error(`Material ${item.name} is inactive.`);
            }

            if (item.quantity_on_hand < item.quantity) {
                throw new Error(`Insufficient stock for ${item.name}.`);
            }
        }

        // Store updated material information for the response
        const updatedItems = [];

        // Deduct stock and record each movement
        for (const item of itemsResult.rows) {

            const updateResult = await client.query(
                `UPDATE materials
                 SET quantity_on_hand = quantity_on_hand - $1,
                     updated_at = CURRENT_TIMESTAMP
                 WHERE id = $2
                 RETURNING id, name, quantity_on_hand, is_active`,
                [item.quantity, item.material_id]
            );

            await client.query(
                `INSERT INTO stock_movements
                 (material_id, request_id, movement_type,
                  quantity, note, performed_by)
                 VALUES ($1, $2, 'stock_out', $3, $4, $5)`,
                [
                    item.material_id,
                    requestId,
                    item.quantity,
                    note,
                    financeUserId
                ]
            );

            // Save the updated quantity
            updatedItems.push({
                material_id: item.material_id,
                quantity: item.quantity,
                name: updateResult.rows[0].name,
                quantity_on_hand: updateResult.rows[0].quantity_on_hand,
                is_active: updateResult.rows[0].is_active
            });
        }

        // Mark request as completed
        await client.query(
            `UPDATE requests
             SET status = 'completed',
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $1`,
            [requestId]
        );

        await client.query("COMMIT");

        return {
            request_id: requestId,
            status: "completed",
            items: updatedItems
        };

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;

    } finally {
        client.release();
    }
};

// 3. Get stock movement history
const getStockHistory = async () => {
    const result = await pool.query(
        `SELECT sm.*, m.name AS material_name,
                u.full_name AS performed_by_name
         FROM stock_movements sm
         JOIN materials m ON sm.material_id = m.id
         JOIN users u ON sm.performed_by = u.id
         ORDER BY sm.created_at DESC`
    );

    return result.rows;
};

module.exports = {
    addStock,
    issueMaterials,
    getStockHistory
};
