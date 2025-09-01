const Joi = require('joi'); // Validation library for defining and enforcing data schemas.
const podcastService = require('../services/podcastService'); // Service layer for podcast-related business logic.
const path = require('path'); // Node.js module for handling file paths.
const fs = require('fs'); // Node.js module for file system operations.
const formidable = require("formidable"); // Module for handling file uploads.
const speech = require("@google-cloud/speech"); // Google Cloud Speech-to-Text library.

// Directory path for storing uploaded video files.
const uploadDir = path.join(__dirname, '..', 'uploads', 'videos');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true }); // Create the directory if it doesn't exist.
}

// Validation schema for podcast data.
const podcastSchema = Joi.object({
    title: Joi.string().required().min(3), // Title: required, minimum length of 3 characters.
    description: Joi.string().required().min(5), // Description: required, minimum length of 5 characters.
    cover_image: Joi.string().uri().allow('', null).optional(), // Cover image: optional, must be a valid URI or null.
    videoFile: Joi.any() // Video file: optional.
});

const podcastController = {
    /**
     * Creates a new podcast.
     * @param {object} req - The request object containing podcast data in req.body and video file in req.files.
     * @param {object} res - The response object used to return the created podcast or an error message.
     */
    createPodcast: async (req, res) => {
        const { error } = podcastSchema.validate(req.body); // Validate request data against schema.
        if (error) {
            return res.status(400).json({ message: error.details[0].message }); // Respond with validation error.
        }

        const { title, description, cover_image } = req.body; // Extract podcast details from the request body.
        const videoFile = req.files.videoFile; // Extract the uploaded video file.

        // Generate a unique filename using the current timestamp.
        const timestamp = new Date().toISOString().replace(/[-:.]/g, "");
        const fileExtension = path.extname(videoFile.name); // Get the file extension.
        const newFileName = `${timestamp}${fileExtension}`; // Construct the new filename.

        const filePath = `uploads/videos/${newFileName}`; // Relative file path for storage.
        const uploadPath = path.join(uploadDir, newFileName); // Absolute file path for storage.

        await videoFile.mv(uploadPath); // Move the uploaded file to the designated directory.
        try {
            // Save podcast details in the database.
            const newPodcast = await podcastService.createPodcast({
                title,
                description,
                userId: req.user.user_id,
                cover_image,
                videoFilePath: filePath
            });
            res.status(201).json({ message: 'Podcast created successfully', podcast: newPodcast }); // Respond with success.
        } catch (error) {
            console.error('Failed to create podcast:', error); // Log the error for debugging.
            res.status(500).json({ message: 'Failed to create podcast', error: error.message }); // Respond with server error.
        }
    },

    /**
     * Retrieves all podcasts.
     * @param {object} req - The request object.
     * @param {object} res - The response object used to return the podcasts or an error message.
     */
    getPodcasts: async (req, res) => {
        try {
            const podcasts = await podcastService.getAllPodcasts(); // Fetch all podcasts.
            res.status(200).json(podcasts); // Respond with the list of podcasts.
        } catch (error) {
            console.error('Error retrieving podcasts:', error); // Log the error for debugging.
            res.status(500).json({ message: 'Error retrieving podcasts', error: error.message }); // Respond with server error.
        }
    },

    /**
     * Retrieves a podcast by its ID.
     * @param {object} req - The request object containing the podcast ID in req.params.
     * @param {object} res - The response object used to return the podcast or an error message.
     */
    getPodcastById: async (req, res) => {
        const { id } = req.params; // Extract the podcast ID from the route parameters.
        try {
            const podcast = await podcastService.getPodcastById(id); // Fetch the podcast by ID.
            if (!podcast) {
                return res.status(404).json({ message: 'Podcast not found' }); // Respond if not found.
            }
            res.status(200).json(podcast); // Respond with the podcast details.
        } catch (error) {
            console.error('Error retrieving podcast:', error); // Log the error for debugging.
            res.status(500).json({ message: 'Error retrieving podcast', error: error.message }); // Respond with server error.
        }
    },

    /**
     * Updates a podcast's details.
     * @param {object} req - The request object containing podcast ID in req.params and updated data in req.body.
     * @param {object} res - The response object used to return the updated podcast or an error message.
     */
    updatePodcast: async (req, res) => {
        const { id } = req.params; // Extract the podcast ID from the route parameters.
        const { error } = podcastSchema.validate(req.body); // Validate request data against schema.
        if (error) {
            return res.status(400).json({ message: error.details[0].message }); // Respond with validation error.
        }

        const { title, description, cover_Image } = req.body; // Extract updated details from the request body.
        try {
            // Update the podcast in the database.
            const updatedPodcast = await podcastService.updatePodcast(id, title, description, cover_Image);
            if (updatedPodcast) {
                res.status(200).json({ message: 'Podcast updated successfully', podcast: updatedPodcast }); // Respond with success.
            } else {
                res.status(404).json({ message: 'No update needed or podcast not found' }); // Respond if no update occurred.
            }
        } catch (error) {
            console.error('Failed to update podcast:', error); // Log the error for debugging.
            res.status(500).json({ message: 'Failed to update podcast', error: error.message }); // Respond with server error.
        }
    },

    /**
     * Deletes a podcast by its ID.
     * @param {object} req - The request object containing the podcast ID in req.params.
     * @param {object} res - The response object used to confirm the deletion or return an error message.
     */
    deletePodcast: async (req, res) => {
        const podcastId = req.params.id; // Extract the podcast ID from the route parameters.
        try {
            const result = await podcastService.deletePodcast(podcastId); // Delete the podcast.
            if (result) {
                res.status(200).json({ message: 'Podcast deleted successfully' }); // Respond with success.
            } else {
                res.status(404).json({ message: 'Podcast not found' }); // Respond if not found.
            }
        } catch (error) {
            console.error('Error deleting podcast:', error); // Log the error for debugging.
            res.status(500).json({ message: 'Internal server error', error: error.message }); // Respond with server error.
        }
    }
};

module.exports = podcastController;