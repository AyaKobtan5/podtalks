const bcrypt = require('bcrypt'); // Library for hashing passwords.
const userService = require('../services/userService'); // Service layer for user-related operations.

const userController = {
    /**
     * Registers a new user.
     * @param {object} req - The request object containing username, email, and password in req.body.
     * @param {object} res - The response object used to return the registered user or an error message.
     */
    registerUser: async (req, res) => {
        const { username, email, password } = req.body; // Extract registration details from the request body.
        if (!username || !email || !password) {
            return res.status(400).json({ message: 'Username, email, and password are required' }); // Validate input.
        }

        try {
            const existingUser = await userService.getUserByEmail(email); // Check if user already exists.
            if (existingUser) {
                return res.status(400).json({ message: 'User already exists' }); // Respond if user exists.
            }

            const newUser = await userService.registerUser({ username, email, password }); // Register the new user.

            res.status(201).json({
                message: 'User registered successfully',
                user: { user_id: newUser.userId, username, email }, // Respond with the newly created user's details.
            });
        } catch (error) {
            console.error('Error registering user:', error); // Log the error for debugging.
            res.status(500).json({ message: 'Failed to register user', error: error.message }); // Respond with server error.
        }
    },

    /**
     * Retrieves the profile of the logged-in user.
     * @param {object} req - The request object containing user authentication details in req.user.
     * @param {object} res - The response object used to return the user profile or an error message.
     */
    getUserProfile: async (req, res) => {
        try {
            console.log('User ID from req.user:', req.user.user_id); // Debugging log for user ID.
            const user = await userService.getUserById(req.user.user_id); // Fetch user profile using user ID.
            if (!user) {
                return res.status(404).json({ message: 'User not found' }); // Respond if user is not found.
            }
            console.log('Retrieved user profile:', user); // Debugging log for the retrieved user profile.
            const { password, ...userProfile } = user; // Exclude the password field from the response.
            res.status(200).json({ user: userProfile }); // Respond with the user profile.
        } catch (error) {
            console.error('Error retrieving user profile:', error); // Log the error for debugging.
            res.status(500).json({ message: 'Error retrieving user profile', error: error.message }); // Respond with server error.
        }
    },

    /**
     * Updates the profile of the logged-in user.
     * @param {object} req - The request object containing updated data in req.body and user ID in req.user.
     * @param {object} res - The response object used to return the updated user profile or an error message.
     */
    updateUserProfile: async (req, res) => {
        const { username, email } = req.body; // Extract updated details from the request body.

        if (!username || !email) {
            return res.status(400).json({ message: 'Username and email are required' }); // Validate input.
        }

        try {
            const updatedUser = await userService.updateUserProfile(req.user.user_id, { username, email }); // Update user profile.
            if (!updatedUser) {
                return res.status(404).json({ message: 'User not found' }); // Respond if user is not found.
            }

            const { password, ...userProfile } = updatedUser; // Exclude the password field from the response.
            res.status(200).json({ message: 'Profile updated successfully', user: userProfile }); // Respond with the updated profile.
        } catch (error) {
            console.error('Failed to update profile:', error); // Log the error for debugging.
            res.status(500).json({ message: 'Failed to update profile', error: error.message }); // Respond with server error.
        }
    },
};

module.exports = userController; // Export the user controller for use in routing.
