const db = require('../config/db'); // Import the database configuration for executing queries.

/**
 * Adds a podcast to the user's favorites.
 * @param {object} req - The request object containing user_id and podcast_id in req.body.
 * @param {object} res - The response object used to confirm the addition or return an error message.
 */
const addFavorite = async (req, res) => {
    const { user_id, podcast_id } = req.body;
    try {
        // SQL query to insert the favorite record into the database.
        const query = `INSERT INTO favorites (user_id, podcast_id) VALUES (?, ?)`;
        await db.query(query, [user_id, podcast_id]); // Execute the query with parameterized values.
        res.status(201).json({ message: 'Podcast added to favorites' }); // Respond with success message.
    } catch (error) {
        res.status(500).json({ message: 'Failed to add to favorites', error: error.message }); // Respond with server error.
    }
};

/**
 * Retrieves all favorite podcasts for a specific user.
 * @param {object} req - The request object containing userId in req.params.
 * @param {object} res - The response object used to return the favorites or an error message.
 */
const getFavorites = async (req, res) => {
    const { userId } = req.params; // Extract userId from the request parameters.
    try {
        // SQL query to fetch all podcasts marked as favorite by the user.
        const query = `SELECT podcast_id FROM favorites WHERE user_id = ?`;
        const favorites = await db.query(query, [userId]); // Execute the query with the userId.
        res.json(favorites); // Respond with the list of favorite podcast IDs.
    } catch (error) {
        res.status(500).json({ message: 'Failed to get favorites', error: error.message }); // Respond with server error.
    }
};

/**
 * Removes a podcast from the user's favorites.
 * @param {object} req - The request object containing userId and podcastId in req.params.
 * @param {object} res - The response object used to confirm the removal or return an error message.
 */
const removeFavorite = async (req, res) => {
    const { userId, podcastId } = req.params; // Extract userId and podcastId from the request parameters.
    try {
        // SQL query to delete the favorite record from the database.
        const query = `DELETE FROM favorites WHERE user_id = ? AND podcast_id = ?`;
        await db.query(query, [userId, podcastId]); // Execute the query with parameterized values.
        res.json({ message: 'Favorite removed' }); // Respond with success message.
    } catch (error) {
        res.status(500).json({ message: 'Failed to remove favorite', error: error.message }); // Respond with server error.
    }
};

module.exports = {
    addFavorite, // Export the function to handle adding favorites.
    getFavorites, // Export the function to handle fetching favorites.
    removeFavorite // Export the function to handle removing favorites.
};
