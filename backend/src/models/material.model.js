
const pool = require("../config/db");

// 1. Get all materials
const getAllMaterials = async () => {
    const result = await pool.query(
        `SELECT *
         FROM materials
         ORDER BY id ASC`
    );

    return result.rows;
};

// 2. Get one material by ID
const getMaterialById = async (id) => {
    const result = await pool.query(
        `SELECT *
         FROM materials
         WHERE id = $1`,
        [id]
    );

    return result.rows[0];
};

// 3. Add a new material
const createMaterial = async (materialData) => {
    const {
        name,
        description,
        quantity_on_hand,
        minimum_stock
    } = materialData;

    const result = await pool.query(
        `INSERT INTO materials
        (name, description, quantity_on_hand, minimum_stock)
        VALUES ($1, $2, $3, $4)
        RETURNING *`,
        [
            name,
            description,
            quantity_on_hand,
            minimum_stock
        ]
    );

    return result.rows[0];
};

// 4. Update an existing material
const updateMaterial = async (id, materialData) => {
    const {
        name,
        description,
        quantity_on_hand,
        minimum_stock
    } = materialData;

    const result = await pool.query(
        `UPDATE materials
         SET name = $1,
             description = $2,
             quantity_on_hand = $3,
             minimum_stock = $4,
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $5
         RETURNING *`,
        [
            name,
            description,
            quantity_on_hand,
            minimum_stock,
            id
        ]
    );

    return result.rows[0];
};

// Export all functions
module.exports = {
    getAllMaterials,
    getMaterialById,
    createMaterial,
    updateMaterial
};
