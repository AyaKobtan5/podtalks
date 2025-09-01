const Joi = require('joi'); // Import Joi for data validation.
const db = require('../config/db'); // Import database configuration to execute SQL queries.
const axios = require('axios'); // Import axios to make HTTP requests for URL validation.

// Define the schema for episode data validation using Joi.
const episodeSchema = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    podcastId: Joi.number().required(),
    audioUrl: Joi.string().uri().required(),
    duration: Joi.number().positive().required()
});

// Function to check if a URL is accessible via HTTP HEAD request.
const isUrlAccessible = async (url) => {
    try {
        const response = await axios.head(url);
        return response.status === 200;
    } catch (error) {
        console.error(`URL check failed for ${url}`, error);
        return false;
    }
};

const episodeService = {
    // Create a new episode with validated data and accessible audio URL.
    createEpisode: async (episodeData) => {
        // Ensure the audio URL is accessible.
        if (!await isUrlAccessible(episodeData.audioUrl)) {
            throw new Error("Audio URL is not accessible");
        }
        // Validate episode data against the schema.
        const { error } = episodeSchema.validate(episodeData);
        if (error) {
            throw new Error(`Validation failed: ${error.details[0].message}`);
        }

        // SQL query to insert the new episode into the database.
        const query = `
            INSERT INTO episodes (title, description, podcast_id, audio_url, duration, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, NOW(), NOW())
        `;
        const params = [episodeData.title, episodeData.description, episodeData.podcastId, episodeData.audioUrl, episodeData.duration];

        try {
            const result = await db.query(query, params);
            return { id: result.insertId, ...episodeData };
        } catch (error) {
            throw new Error(`Error creating episode: ${error.message}`);
        }
    },

    // Retrieve all episodes for a specific podcast by ID.
    getEpisodesByPodcastId: async (podcastId) => {
        const query = `
            SELECT episode_id AS id, title, description, audio_url AS audioUrl, duration, podcast_id AS podcastId
            FROM episodes
            WHERE podcast_id = ?
        `;

        try {
            const episodes = await db.query(query, [podcastId]);
            return episodes;
        } catch (error) {
            throw new Error(`Error fetching episodes: ${error.message}`);
        }
    },

    // Retrieve a specific episode by its ID.
    getEpisodeById: async (id) => {
        const query = `
            SELECT episode_id AS id, title, description, audio_url AS audioUrl, duration, podcast_id AS podcastId
            FROM episodes
            WHERE episode_id = ?
        `;

        try {
            const [episode] = await db.query(query, [id]);
            return episode;
        } catch (error) {
            throw new Error(`Error fetching episode: ${error.message}`);
        }
    },

    // Update an episode's details after validating the updated data and checking URL accessibility.
    updateEpisode: async (id, episodeData) => {
        if (!await isUrlAccessible(episodeData.audioUrl)) {
            throw new Error("Audio URL is not accessible");
        }
        const query = `
            UPDATE episodes
            SET title = ?, description = ?, audio_url = ?, duration = ?, updated_at = NOW()
            WHERE episode_id = ?
        `;
        const params = [episodeData.title, episodeData.description, episodeData.audioUrl, episodeData.duration, id];

        try {
            const result = await db.query(query, params);
            if (result.affectedRows === 0) throw new Error("Episode not found");
            return { id, ...episodeData };
        } catch (error) {
            throw new Error(`Error updating episode: ${error.message}`);
        }
    },

    // Delete an episode by ID.
    deleteEpisode: async (id) => {
        const query = `DELETE FROM episodes WHERE episode_id = ?`;

        try {
            const result = await db.query(query, [id]);
            if (result.affectedRows === 0) throw new Error("Episode not found");
            return { id };
        } catch (error) {
            throw new Error(`Error deleting episode: ${error.message}`);
        }
    },
};

module.exports = episodeService;
