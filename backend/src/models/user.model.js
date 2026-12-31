
const pool = require("../config/db");

// Get all users
const getAllUsers = async () => {
    const result = await pool.query(
        `SELECT id, full_name, email, role, is_active, created_at
         FROM users
         ORDER BY id ASC`
    );

    return result.rows;
};

// Get one user by ID
const getUserById = async (id) => {
    const result = await pool.query(
        `SELECT id, full_name, email, role, is_active, created_at
         FROM users
         WHERE id = $1`,
        [id]
    );

    return result.rows[0];
};

// Create a new user
const createUser = async (userData) => {
    const { full_name, email, password_hash, role } = userData;

    const result = await pool.query(
        `INSERT INTO users (full_name, email, password_hash, role)
         VALUES ($1, $2, $3, $4)
         RETURNING id, full_name, email, role, is_active, created_at`,
        [full_name, email, password_hash, role]
    );

    return result.rows[0];
};

// Update user information
const updateUser = async (id, userData) => {
    const { full_name, email, role } = userData;

    const result = await pool.query(
        `UPDATE users
         SET full_name = $1, email = $2, role = $3
         WHERE id = $4
         RETURNING id, full_name, email, role, is_active, created_at`,
        [full_name, email, role, id]
    );

    return result.rows[0];
};

// Activate or deactivate a user
const updateUserStatus = async (id, is_active) => {
    const result = await pool.query(
        `UPDATE users
         SET is_active = $1
         WHERE id = $2
         RETURNING id, full_name, email, role, is_active`,
        [is_active, id]
    );

    return result.rows[0];
};

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    updateUserStatus
};
