const User = require('../Models/user'); // Importing the User model for database operations.
const jwt = require('jsonwebtoken'); // JSON Web Token library for generating and verifying tokens.
const bcrypt = require('bcrypt'); // Library for hashing and comparing passwords securely.
const Joi = require('joi'); // Validation library to define and validate data schemas.

// Joi schema for validating user registration data.
const registerSchema = Joi.object({
    username: Joi.string().min(3).max(30).required(), // Username: required, between 3 and 30 characters.
    email: Joi.string().email().required(), // Email: required and must be a valid email format.
    password: Joi.string().min(5).required() // Password: required and must be at least 5 characters.
});

// Joi schema for validating user login data.
const loginSchema = Joi.object({
    email: Joi.string().email().required(), // Email: required and must be a valid email format.
    password: Joi.string().required() // Password: required.
});

// Controller for handling authentication logic.
const authController = {
    // Method for user registration.
    register: async (req, res) => {
        const { username, email, password } = req.body; // Extracting user data from request body.
        try {
            // Check if a user with the provided email already exists.
            const existingUser = await User.findByEmail(email);
            if (existingUser) {
                return res.status(400).json({ message: 'Email already in use' }); // Respond with error if email is taken.
            }

            // Hash the user's password before storing it in the database.
            const hashedPassword = await bcrypt.hash(password, 10);

            // Create a new user record in the database.
            const newUser = await User.create({ username, email, password: hashedPassword });

            // Respond with success message and the newly created user object.
            res.status(201).json({ message: 'User registered successfully', user: newUser });
        } catch (error) {
            console.error("Error during registration:", error.message); // Log any errors during registration.
            res.status(500).json({ message: 'Error registering user', error: error.message }); // Respond with a server error.
        }
    },

    // Method for user login.
    login: async (req, res) => {
        const { email, password } = req.body; 
        try {
            // Find the user by email in the database.
            const user = await User.findByEmail(email);
            if (!user) {
                return res.status(404).json({ message: 'user not found' }); // Respond with error if user is not found.
            }

            // Compare the provided password with the stored hashed password.
            const isPasswordValid = await bcrypt.compare(password, user.password);
            if (!isPasswordValid) {
                return res.status(401).json({ message: 'Invalid credentials' }); // Respond with error if password is invalid.
            }

            // Generate a JWT token with the user's ID and a 7-hour expiration time.
            const token = jwt.sign({ id: user.user_id }, process.env.JWT_SECRET, { expiresIn: '7h' });

            // Respond with the generated token, user ID, and username.
            res.status(200).json({ token, userId: user.user_id, username: user.username });
        } catch (error) {
            console.error("Error during login:", error.message); // Log any errors during login.
            res.status(500).json({ message: 'Error logging in', error: error.message }); // Respond with a server error.
        }
    }
};

module.exports = authController;
