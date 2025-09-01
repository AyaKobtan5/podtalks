const db = require('../config/db'); // Import the database configuration to interact with the MySQL database.
const bcrypt = require('bcrypt'); // Import bcrypt to hash passwords securely.
const jwt = require('jsonwebtoken'); // Import jsonwebtoken to issue JWTs for authentication.

const authService = {
    /**
     * Registers a new user by hashing their password and storing user details in the database.
     * @param {string} username - User's username.
     * @param {string} email - User's email, which must be unique.
     * @param {string} password - User's plaintext password to be hashed.
     * @returns {Object} User information including user ID, username, and email if successful.
     * @throws {Error} When registration fails either due to a database error or other issues.
     */
    register: async (username, email, password) => {
        const hashedPassword = await bcrypt.hash(password, 10); // Hash password with bcrypt.
        const query = `
            INSERT INTO users (username, email, password, created_at, updated_at)
            VALUES (?, ?, ?, NOW(), NOW())
        `; // SQL query to insert a new user into the database.
        const params = [username, email, hashedPassword]; // Parameters for the SQL query.

        try {
            const result = await db.query(query, params);
            const userId = result.insertId; // Extract user ID from the database response.
            return { userId, username, email }; // Return user details.
        } catch (error) {
            console.error(`Registration failed: ${error.message}`); // Log registration failure.
            throw new Error('Unable to register user at this time'); // Throw an error if registration fails.
        }
    },

    /**
     * Authenticates a user by their email and password.
     * @param {string} email - User's email.
     * @param {string} password - User's plaintext password.
     * @returns {Object} Authentication token and user details if credentials are valid.
     * @throws {Error} When login fails due to database issues or invalid credentials.
     */
    login: async (email, password) => {
        const query = `SELECT * FROM users WHERE email = ?`; // SQL query to find the user by email.
        try {
            const rows = await db.query(query, [email]);
            const user = rows[0]; // First row of the results.
            if (!user) return { error: 'Invalid credentials', code: 401 }; // Return an error if no user found.

            const isPasswordValid = await bcrypt.compare(password, user.password); // Compare provided password with the hashed password.
            if (!isPasswordValid) return { error: 'Invalid credentials', code: 401 }; // Return error if passwords do not match.

            const token = jwt.sign({ id: user.user_id }, process.env.JWT_SECRET, { expiresIn: '1h' }); // Generate a JWT.
            return { token, userId: user.user_id, username: user.username }; // Return the JWT and user details.
        } catch (error) {
            console.error(`Login failed: ${error.message}`); // Log login failure.
            throw new Error('Unable to process login at this time'); // Throw an error if login process fails.
        }
    },

    /**
     * Finds a user by their email address.
     * @param {string} email - The email address to search for in the database.
     * @returns {Object|null} The user object if found, otherwise null.
     * @throws {Error} When the database operation fails.
     */
    findByEmail: async (email) => {
        const query = `SELECT * FROM users WHERE email = ?`; // SQL query to retrieve user by email.
        const params = [email];

        try {
            const rows = await db.query(query, params);
            const user = rows[0]; // First row of the results, if any.
            return user || null; // Return the user object or null if no user is found.
        } catch (error) {
            console.error(`Error finding user by email: ${error.message}`); // Log error on failure.
            throw new Error('Failed to retrieve user by email'); // Throw an error if the operation fails.
        }
    },
};

module.exports = authService;