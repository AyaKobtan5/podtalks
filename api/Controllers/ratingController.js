const Joi = require('joi'); // Library for data validation.
const ratingService = require('../services/ratingService'); // Service layer for rating operations.

// Validation schema for rating data.
const ratingSchema = Joi.object({
    podcastId: Joi.number().required(), // Podcast ID: required and must be a number.
    rating: Joi.number().integer().min(1).max(5).required(), // Rating: required, integer between 1 and 5.
    review: Joi.string().allow('', null) // Review: optional, can be an empty string or null.
});

const ratingController = {
    /**
     * Submits a rating for a podcast.
     * @param {object} req - The request object containing rating data in req.body.
     * @param {object} res - The response object used to return the created rating or an error message.
     */
    ratePodcast: async (req, res) => {
        const { error } = ratingSchema.validate(req.body); // Validate request data against schema.
        if (error) return res.status(400).json({ message: error.details[0].message }); // Respond with validation error.

        const { podcastId, rating, review } = req.body; // Extract rating details from the request body.
        try {
            // Submit the rating using the service layer.
            const newRating = await ratingService.ratePodcast(podcastId, req.user.user_id, rating, review);
            res.status(201).json({ message: 'Rating submitted successfully', rating: newRating }); // Respond with success.
        } catch (error) {
            console.error('Failed to submit rating:', error); // Log the error for debugging.
            res.status(500).json({ message: 'Failed to submit rating', error: error.message }); // Respond with server error.
        }
    },

    /**
     * Retrieves all ratings for a specific podcast.
     * @param {object} req - The request object with podcast ID in req.params.
     * @param {object} res - The response object used to return ratings or an error message.
     */
    getRatingsByPodcast: async (req, res) => {
        const { podcastId } = req.params; // Extract podcast ID from route parameters.

        try {
            const ratings = await ratingService.getRatingsByPodcastId(podcastId); // Fetch ratings using the service.
            if (!ratings.length) {
                return res.status(404).json({ message: 'No ratings found for this podcast' }); // Respond if no ratings are found.
            }
            res.status(200).json({ ratings }); // Respond with the list of ratings.
        } catch (error) {
            console.error('Error retrieving ratings:', error); // Log the error for debugging.
            res.status(500).json({ message: 'Error retrieving ratings', error: error.message }); // Respond with server error.
        }
    },

    /**
     * Calculates the average rating of a podcast.
     * @param {object} req - The request object containing podcast ID in req.params.
     * @param {object} res - The response object used to return the average rating or an error message.
     */
    getAverageRating: async (req, res) => {
        const { podcastId } = req.params; // Extract podcast ID from route parameters.

        try {
            const averageRating = await ratingService.calculateAverageRating(podcastId); // Calculate average rating.
            res.status(200).json({ averageRating }); // Respond with the calculated average rating.
        } catch (error) {
            console.error('Error calculating average rating:', error); // Log the error for debugging.
            res.status(500).json({ message: 'Error calculating average rating', error: error.message }); // Respond with server error.
        }
    }
};

module.exports = ratingController;
