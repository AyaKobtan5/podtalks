const Joi = require('joi');
const bcrypt = require('bcrypt'); // Import bcrypt for password hashing functionality.
const db = require('../config/db'); // Import the database configuration to interact with your database.

// Define a Joi schema to validate user details for creating and updating user records.
const userSchema = Joi.object({
    username: Joi.string().alphanum().min(3).max(30).required(), // Username must be 3-30 characters long and alphanumeric.
    email: Joi.string().email().required(), // Email must be a valid email format.
    password: Joi.string().min(6).required(), // Password must be at least 6 characters long.
    profileImage: Joi.string().uri().allow(null) // Profile image URL is optional and must be a valid URI if provided.
});

const User = {
    /**
     * Create a new user in the database.
     * @param {Object} user details including username, email, password, and optionally a profile image URL.
     * @returns {Object} Contains user ID and provided details upon successful creation.
     * @throws {Error} If validation fails or database interaction fails.
     */
    create: async ({ username, email, password, profileImage }) => {
        // Validate user input against the schema.
        const { error } = userSchema.validate({ username, email, password, profileImage });
        if (error) {
            console.error("Validation Error:", error.details[0].message);
            throw new Error(`Validation failed: ${error.details[0].message}`);
        }
        // Prepare SQL query to insert a new user.
        const query = `INSERT INTO users (username, email, password, profile_image) VALUES (?, ?, ?, ?)`;
        const params = [username, email, password, profileImage];
        try {
            const result = await db.query(query, params);
            const userId = result.insertId; // Retrieve the auto-generated user ID.
            return { userId, username, email, profileImage };
        } catch (error) {
            console.error("DB Error:", error.message);
            throw new Error(`Error creating user: ${error.message}`);
        }
    },

    /**
     * Update user profile details in the database.
     * @param {number} userId - ID of the user to update.
     * @param {string} username - Updated username.
     * @param {string} email - Updated email address.
     * @param {string} profileImage - Updated URL of the profile image.
     * @returns {Object} Updated user details.
     * @throws {Error} If validation fails or database interaction fails.
     */
    updateProfile: async (userId, username, email, profileImage) => {
        // Validate user input before updating.
        const { error } = userSchema.validate({ username, email, profileImage });
        if (error) throw new Error(`Validation failed: ${error.details[0].message}`);
        // Prepare SQL query to update user details.
        const query = `UPDATE users SET username = ?, email = ?, profile_image = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?`;
        const params = [username, email, profileImage, userId];
        try {
            const result = await db.query(query, params);
            return { userId, username, email, profileImage };
        } catch (error) {
            throw new Error(`Error updating profile: ${error.message}`);
        }
    },

    /**
     * Retrieve a user by their email address.
     * @param {string} email - Email address to search for.
     * @returns {Object|null} User object if found, null otherwise.
     * @throws {Error} If the database operation fails.
     */
    findByEmail: async (email) => {
        const query = `SELECT * FROM users WHERE email = ? LIMIT 1`;
        const params = [email];
        try {
            const rows = await db.query(query, params);
            return rows.length ? rows[0] : null;
        } catch (error) {
            console.error("Find by Email Error:", error.message);
            throw new Error('Database operation failed');
        }
    },

    /**
     * Delete a user from the database.
     * @param {number} userId - ID of the user to delete.
     * @returns {Object} Result of the deletion operation.
     * @throws {Error} If the user does not exist or the database operation fails.
     */
    deleteUser: async (userId) => {
        const query = `DELETE FROM users WHERE user_id = ?`;
        const params = [userId];
        try {
            const result = await db.query(query, params);
            return result;
        } catch (error) {
            throw new Error(`Error deleting user: ${error.message}`);
        }
    },

    /**
     * Find a user by their ID.
     * @param {number} userId - ID of the user to find.
     * @returns {Object} User details if found.
     * @throws {Error} If the user does not exist or the database operation fails.
     */
    findById: async (userId) => {
        const query = `SELECT * FROM users WHERE user_id = ?`;
        const params = [userId];
        try {
            const rows = await db.query(query, params);
            const user = rows[0];
            return user;
        } catch (error) {
            throw new Error(`Error finding user by ID: ${error.message}`);
        }
    },

    /**
     * Retrieve all users from the database.
     * @returns {Array} List of all user records.
     * @throws {Error} If the database operation fails.
     */
    getAllUsers: async () => {
        const query = `SELECT * FROM users`;
        try {
            const rows = await db.query(query);
            return rows;
        } catch (error) {
            throw new Error(`Error fetching users: ${error.message}`);
        }
    }
};

module.exports = User;
