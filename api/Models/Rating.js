const Joi = require('joi');
const db = require('../config/db');

const ratingSchema = Joi.object({
    podcastId: Joi.number().required(),
    userId: Joi.number().required(),
    rating: Joi.number().integer().min(1).max(5).required(),
    review: Joi.string().allow(null, '')
});

const Rating = {
    create: async ({ podcastId, userId, rating, review }) => {
        const { error } = ratingSchema.validate({ podcastId, userId, rating, review });
        if (error) throw new Error(`Validation failed: ${error.details[0].message}`);

        const query = `
            INSERT INTO ratings (podcast_id, user_id, rating, review)
            VALUES (?, ?, ?, ?)`;
        const params = [podcastId, userId, rating, review || null];
        try {
            const result = await db.query(query, params);
            return result.insertId; // Return the ID of the newly inserted rating
        } catch (error) {
            throw new Error(`Error creating rating: ${error.message}`);
        }
    },

    updateRating: async ({ podcastId, userId, rating, review }) => {
        const { error } = ratingSchema.validate({ podcastId, userId, rating, review });
        if (error) throw new Error(`Validation failed: ${error.details[0].message}`);

        const query = `
            UPDATE ratings
            SET rating = ?, review = ?, updated_at = CURRENT_TIMESTAMP
            WHERE podcast_id = ? AND user_id = ?`;
        const params = [rating, review, podcastId, userId];
        try {
            await db.query(query, params);
            return { updated: true, podcastId, userId, rating, review };
        } catch (error) {
            throw new Error(`Error updating rating: ${error.message}`);
        }
    },

    // Method to delete a rating
    deleteRating: async (podcastId, userId) => {
        const query = `DELETE FROM ratings WHERE podcast_id = ? AND user_id = ?`;
        const params = [podcastId, userId];
        try {
            const result = await db.query(query, params);
            return result; // Return the result of the delete operation
        } catch (error) {
            throw new Error(`Error deleting rating: ${error.message}`);
        }
    }
};

module.exports = Rating;
