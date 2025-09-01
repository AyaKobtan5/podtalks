const Joi = require('joi'); // Validation library for defining and enforcing data schemas.
const episodeService = require('../services/episodeService'); // Service layer handling episode-related business logic.

// Joi schema to validate the structure and content of episode data.
const episodeSchema = Joi.object({
    title: Joi.string().required(), // Title of the episode: required.
    description: Joi.string().required(), // Description of the episode: required.
    podcast_id: Joi.number().required(), // ID of the associated podcast: required.
    audio_url: Joi.string().uri(), // Audio URL: optional but must be a valid URI if provided.
    duration: Joi.number().min(1).required() // Duration of the episode in minutes: required and must be at least 1.
});

// Controller for handling HTTP requests related to episodes.
const episodeController = {
    /**
     * Creates a new episode.
     * @param {object} req - The request object containing episode data in req.body.
     * @param {object} res - The response object used to return the created episode or an error message.
     */
    createEpisode: async (req, res) => {
        // Validate the request body against the defined schema.
        const { error } = episodeSchema.validate(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const { title, description, podcast_id, audio_url, duration } = req.body;

        try {
            // Call the service to create a new episode.
            const episode = await episodeService.createEpisode(title, description, podcast_id, audio_url, duration);
            res.status(201).json({ message: "Episode created successfully", episode }); // Respond with success message.
        } catch (error) {
            console.error("Error creating episode:", error); // Log the error for debugging.
            res.status(500).json({ message: "Failed to create episode", error: error.message }); // Respond with server error.
        }
    },

    /**
     * Retrieves all episodes for a specific podcast using the podcast ID.
     * @param {object} req - The request object containing the podcast_id in req.params.
     * @param {object} res - The response object used to return the episodes or an error message.
     */
    getEpisodesByPodcastId: async (req, res) => {
        const { podcast_id } = req.params;

        try {
            // Call the service to fetch all episodes for the given podcast ID.
            const episodes = await episodeService.getEpisodesByPodcastId(podcast_id);
            if (episodes.length === 0) {
                return res.status(404).json({ message: "No episodes found for this podcast" }); // Respond if no episodes are found.
            }
            res.status(200).json({ episodes }); // Respond with the list of episodes.
        } catch (error) {
            console.error("Error fetching episodes:", error.message); // Log the error for debugging.
            res.status(500).json({ message: "Failed to retrieve episodes", error: error.message }); // Respond with server error.
        }
    },

    /**
     * Retrieves a specific episode by its ID.
     * @param {object} req - The request object containing the episode ID in req.params.
     * @param {object} res - The response object used to return the episode data or an error message.
     */
    getEpisodeById: async (req, res) => {
        const { id } = req.params;

        try {
            // Call the service to fetch the episode by ID.
            const episode = await episodeService.getEpisodeById(id);
            if (!episode) {
                return res.status(404).json({ message: "Episode not found" }); // Respond if the episode is not found.
            }
            res.status(200).json({ episode }); // Respond with the episode data.
        } catch (error) {
            console.error("Error fetching episode:", error.message); // Log the error for debugging.
            res.status(500).json({ message: "Failed to retrieve episode", error: error.message }); // Respond with server error.
        }
    },

    /**
     * Updates an existing episode based on the provided episode ID and updated data.
     * @param {object} req - The request object containing the episode ID in req.params and the updated data in req.body.
     * @param {object} res - The response object used to return the updated episode data or an error message.
     */
    updateEpisode: async (req, res) => {
        const { id } = req.params; // Extract the episode ID from the route parameters.
        const { title, description, audio_url, duration } = req.body; // Extract updated data from the request body.

        // Check if at least one field is provided for updating.
        if (!title && !description && !audio_url && !duration) {
            return res.status(400).json({ message: "At least one field must be provided" });
        }

        try {
            // Call the service to update the episode.
            const updatedEpisode = await episodeService.updateEpisode(id, title, description, audio_url, duration);
            if (!updatedEpisode) {
                return res.status(404).json({ message: "Episode not found or no update needed" }); // Respond if no update occurred.
            }
            res.status(200).json({ message: "Episode updated successfully", episode: updatedEpisode }); // Respond with success message and updated data.
        } catch (error) {
            console.error("Error updating episode:", error.message); // Log the error for debugging.
            res.status(500).json({ message: "Failed to update episode", error: error.message }); // Respond with server error.
        }
    },

    /**
     * Deletes an episode based on the provided ID.
     * @param {object} req - The request object containing the episode ID in req.params.
     * @param {object} res - The response object used to confirm the deletion or return an error message.
     */
    deleteEpisode: async (req, res) => {
        const { id } = req.params;

        try {
            // Call the service to delete the episode by ID.
            const episodeDeleted = await episodeService.deleteEpisode(id);
            if (episodeDeleted) {
                res.status(200).json({ message: "Episode deleted successfully" }); // Respond with success if deletion occurred.
            } else {
                res.status(404).json({ message: "Episode not found" }); // Respond if the episode was not found.
            }
        } catch (error) {
            console.error("Error deleting episode:", error.message); // Log the error for debugging.
            res.status(500).json({ message: "Error deleting episode", error: error.message }); // Respond with server error.
        }
    },
};

module.exports = episodeController; // Export the episode controller for use in routing.
