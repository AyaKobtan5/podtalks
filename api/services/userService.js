const db = require('../config/db'); // Import the database configuration for executing queries.
const bcrypt = require('bcrypt'); // Import bcrypt to hash passwords securely.
const Joi = require('joi'); // Import Joi for validation.
const userModel = require('../Models/user'); // Import the user model for database operations related to users.

// Define the schema for validating new user data.
const userSchema = Joi.object({
    username: Joi.string().alphanum().min(3).max(30).required(), // Username must be 3-30 characters and alphanumeric.
    email: Joi.string().email().required(), // Email must be a valid email format.
    password: Joi.string().pattern(new RegExp('^[a-zA-Z0-9]{3,30}$')), // Password must match the regex pattern.
    profile_image: Joi.string().uri().allow(null) // Profile image URL is optional.
});

// Define the schema for validating user update data.
const updateSchema = Joi.object({
    username: Joi.string().alphanum().min(3).max(30), // Username is optional but must be 3-30 characters and alphanumeric.
    email: Joi.string().email(), // Email is optional but must be valid.
    profile_image: Joi.string().uri().allow(null) // Profile image URL is optional.
});

const userService = {
    /**
     * Retrieves a user by their email address.
     * @param {string} email - The email to search for in the database.
     * @returns {Object|null} - The user object if found, otherwise null.
     */
    getUserByEmail: async (email) => {
        const query = `SELECT * FROM users WHERE email = ?`;
        const params = [email];
        try {
            const rows = await db.query(query, params);
            const user = rows[0];
            return user || null;
        } catch (error) {
            console.error(`Error checking user by email: ${error.message}`);
            throw new Error('Failed to retrieve user by email');
        }
    },

    /**
     * Registers a new user in the database with hashed password.
     * @param {Object} userData - Object containing username, email, and password.
     * @returns {Object} - Contains newly created user ID, username, and email.
     */
    registerUser: async (userData) => {
        console.log("Registering user with data:", userData);
        const { username, email, password } = userData;
        const hashedPassword = await bcrypt.hash(password, 10);
        const query = `
            INSERT INTO users (username, email, password, created_at, updated_at)
            VALUES (?, ?, ?, NOW(), NOW())
        `;
        const params = [username, email, hashedPassword];
        try {
            const result = await db.query(query, params);
            const userId = result.insertId;
            return { userId, username, email };
        } catch (error) {
            console.error('Registration failed:', error.message);
            throw new Error('Unable to register user at this time');
        }
    },

    /**
     * Retrieves a user by their ID from the database.
     * @param {number} userId - The ID of the user to retrieve.
     * @returns {Object|null} - User object if found, otherwise null.
     */
    getUserById: async (userId) => {
        try {
            const user = await userModel.findById(userId);
            return user || null;
        } catch (error) {
            console.error(`Error fetching user by ID: ${error.message}`);
            throw new Error('Failed to fetch user by ID');
        }
    },

    /**
     * Updates a user's profile in the database.
     * @param {number} userId - The ID of the user to update.
     * @param {Object} updates - Object containing the updated username, email, and profile image.
     * @returns {Object} - Updated user details.
     */
    updateUserProfile: async (userId, updates) => {
        const { error } = updateSchema.validate(updates);
        if (error) throw new Error(`Validation failed: ${error.details[0].message}`);

        const query = `
            UPDATE users
            SET username = ?, email = ?, updated_at = CURRENT_TIMESTAMP
            WHERE user_id = ?`;
        const params = [updates.username, updates.email, userId];
        try {
            const result = await db.query(query, params);
            if (result.affectedRows === 0) throw new Error('User not found');
            return { user_id: userId, ...updates };
        } catch (error) {
            console.error(`Error updating user profile: ${error.message}`);
            throw new Error('Failed to update user profile');
        }
    },

    /**
     * Changes a user's password in the database.
     * @param {number} userId - The ID of the user whose password is to be changed.
     * @param {string} newPassword - The new password to hash and update.
     * @returns {Object} - Confirmation of password update.
     */
    changePassword: async (userId, newPassword) => {
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        const query = `
            UPDATE users
            SET password = ?, updated_at = CURRENT_TIMESTAMP
            WHERE user_id = ?`;
        const params = [hashedPassword, userId];
        try {
            const result = await db.query(query, params);
            if (result.affectedRows === 0) throw new Error('User not found');
            return { user_id: userId };
        } catch (error) {
            console.error(`Error changing password: ${error.message}`);
            throw new Error('Failed to change password');
        }
    },
};

module.exports = userService;
