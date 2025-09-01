const Joi = require('joi'); // Import Joi for data validation.
const db = require('../config/db'); // Import the database configuration for SQL operations.

// Define the schema for validating rating data.
const ratingSchema = Joi.object({
    podcastId: Joi.number().required(), // Podcast ID must be a number and is required.
    userId: Joi.number().required(), // User ID must be a number and is required.
    ratingValue: Joi.number().min(1).max(5).required(), // Rating value must be between 1 and 5.
    review: Joi.string().allow('', null) // Review is optional, can be an empty string or null.
});

const ratingService = {
    /**
     * Rate a podcast or update the rating if it already exists.
     * @param {Object} Contains podcastId, userId, ratingValue, and optionally a review.
     * @returns {Object} Contains the rating details, including any new or updated IDs.
     * @throws {Error} If validation fails or database interactions fail.
     */
    ratePodcast: async ({ podcastId, userId, ratingValue, review }) => {
        // Validate input data against the rating schema.
        const { error } = ratingSchema.validate({ podcastId, userId, ratingValue, review });
        if (error) throw new Error(`Validation failed: ${error.details[0].message}`);

        // Check if a rating already exists for the podcast by this user.
        const checkQuery = `SELECT * FROM ratings WHERE podcast_id = ? AND user_id = ?`;
        const checkParams = [podcastId, userId];

        try {
            const [existingRating] = await db.query(checkQuery, checkParams);
            if (existingRating) {
                // If rating exists, update it.
                const updateQuery = `
                    UPDATE ratings
                    SET rating = ?, review = ?, updated_at = CURRENT_TIMESTAMP
                    WHERE podcast_id = ? AND user_id = ?
                `;
                const updateParams = [ratingValue, review || null, podcastId, userId];
                await db.query(updateQuery, updateParams);
                return { podcastId, userId, rating: ratingValue, review };
            } else {
                // If no existing rating, insert a new one.
                const insertQuery = `
                    INSERT INTO ratings (podcast_id, user_id, rating, review, created_at, updated_at)
                    VALUES (?, ?, ?, ?, NOW(), NOW())
                `;
                const insertParams = [podcastId, userId, ratingValue, review || null];
                const result = await db.query(insertQuery, insertParams);
                return { rating_id: result.insertId, podcastId, userId, rating: ratingValue, review };
            }
        } catch (error) {
            throw new Error(`Error processing rating: ${error.message}`);
        }
    },

    /**
     * Retrieves all ratings for a specific podcast, sorted by creation date in descending order.
     * @param {number} podcastId - ID of the podcast whose ratings are to be retrieved.
     * @returns {Array} Array of ratings.
     * @throws {Error} If the database query fails.
     */
    getRatingsByPodcastId: async (podcastId) => {
        const query = `
            SELECT rating_id, user_id, rating, review, created_at
            FROM ratings
            WHERE podcast_id = ?
            ORDER BY created_at DESC
        `;
        const params = [podcastId];

        try {
            const ratings = await db.query(query, params);
            return ratings;
        } catch (error) {
            throw new Error(`Error fetching ratings: ${error.message}`);
        }
    },

    /**
     * Calculates the average rating for a podcast.
     * @param {number} podcastId - ID of the podcast for which to calculate the average rating.
     * @returns {number} Average rating value.
     * @throws {Error} If the database query fails or no ratings are found.
     */
    calculateAverageRating: async (podcastId) => {
        const query = `
            SELECT AVG(rating) AS average_rating FROM ratings WHERE podcast_id = ?
        `;
        const params = [podcastId];

        try {
            const [result] = await db.query(query, params);
            return result.average_rating || 0; // Return 0 if there are no ratings.
        } catch (error) {
            throw new Error(`Error calculating average rating: ${error.message}`);
        }
    }
};

module.exports = ratingService;
