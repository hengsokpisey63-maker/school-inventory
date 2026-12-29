
const pool = require("../config/db");

// 1. Find a user by email
const findUserByEmail = async (email) => {
    const result = await pool.query(
        `SELECT *
         FROM users
         WHERE email = $1`,
        [email]
    );

    return result.rows[0];
};

// 2. Find a user by ID
const findUserById = async (id) => {
    const result = await pool.query(
        `SELECT id, full_name, email, role, is_active, created_at
         FROM users
         WHERE id = $1`,
        [id]
    );

    return result.rows[0];
};

// 3. Create a new user
const createUser = async (userData) => {
    const { full_name, email, password_hash, role } = userData;

    const result = await pool.query(
        `INSERT INTO users
         (full_name, email, password_hash, role)
         VALUES ($1, $2, $3, $4)
         RETURNING id, full_name, email, role, is_active, created_at`,
        [full_name, email, password_hash, role]
    );

    return result.rows[0];
};

// Export functions
module.exports = {
    findUserByEmail,
    findUserById,
    createUser
};
