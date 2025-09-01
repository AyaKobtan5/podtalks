const Joi = require('joi'); // Import Joi for data validation.
const db = require('../config/db'); // Import database configuration to execute SQL queries.

// Define the schema for validating podcast data.
const podcastSchema = Joi.object({
    title: Joi.string().required(), // Title must be a string and is required.
    description: Joi.string().required(), // Description must be a string and is required.
    cover_image: Joi.string().uri().allow('', null).optional() // Cover image is an optional URI, allowing empty string or null.
});

const podcastService = {
    /**
     * Creates a new podcast in the database with validated data.
     * @param {Object} podcast data including title, description, userId, cover image, and optionally a video file path.
     * @returns {Object} Contains the created podcast's ID and other details.
     * @throws {Error} If data validation fails or the database operation encounters an issue.
     */
    createPodcast: async ({ title, description, userId, cover_image, videoFilePath }) => {
        // Validate podcast data against the schema, allowing unknown keys like 'userId' which are not in the schema.
        const { error } = podcastSchema.validate({ title, description, cover_image }, { allowUnknown: true });
        if (error) throw new Error(`Validation failed: ${error.details[0].message}`);

        // SQL query to insert the new podcast into the database.
        const query = `
            INSERT INTO podcasts (title, description, user_id, cover_image, videoFilePath, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, NOW(), NOW())
        `;
        const params = [title, description, userId, cover_image, videoFilePath || null]; // Prepare parameters for SQL query.

        try {
            const result = await db.query(query, params);
            const podcast_id = result.insertId; // Retrieve the newly created podcast ID.
            return { podcast_id, title, description, user_id: userId, cover_image, videoFilePath };
        } catch (error) {
            throw new Error(`Error creating podcast: ${error.message}`);
        }
    },

    /**
     * Retrieves all podcasts from the database, joining with the user table to include the creator's username.
     * @returns {Array} An array of podcasts, each including creator details.
     * @throws {Error} If the database query fails.
     */
    getAllPodcasts: async () => {
        const query = `
            SELECT podcasts.podcast_id, podcasts.title, podcasts.description, podcasts.cover_image,
                   users.username AS creator
            FROM podcasts
            JOIN users ON podcasts.user_id = users.user_id
            ORDER BY podcasts.created_at DESC
        `;

        try {
            const podcasts = await db.query(query);
            return podcasts;
        } catch (error) {
            throw new Error(`Error fetching podcasts: ${error.message}`);
        }
    },

    /**
     * Retrieves a single podcast by its ID, including creator username and video file path.
     * @param {number} id - ID of the podcast to retrieve.
     * @returns {Object|null} Details of the podcast or null if it does not exist.
     * @throws {Error} If the database query fails.
     */
    getPodcastById: async (id) => {
        const query = `
            SELECT podcasts.podcast_id, podcasts.title, podcasts.description, podcasts.cover_image,
                   users.username AS creator, podcasts.videoFilePath
            FROM podcasts
            JOIN users ON podcasts.user_id = users.user_id
            WHERE podcasts.podcast_id = ?
        `;
        const params = [id];

        try {
            const [podcast] = await db.query(query, params);
            return podcast || null;
        } catch (error) {
            throw new Error(`Error fetching podcast: ${error.message}`);
        }
    },

    /**
     * Updates an existing podcast's details in the database.
     * @param {number} id - ID of the podcast to update.
     * @param {Object} updated data including title, description, and cover image URL.
     * @returns {Object} Updated podcast details.
     * @throws {Error} If the podcast is not found or the database operation fails.
     */
    updatePodcast: async (id, title, description, coverImage) => {
        const query = `
            UPDATE podcasts
            SET title = ?, description = ?, cover_image = ?, updated_at = CURRENT_TIMESTAMP
            WHERE podcast_id = ?
        `;
        const params = [title, description, coverImage, id];

        try {
            const result = await db.query(query, params);
            if (result.affectedRows === 0) throw new Error('Podcast not found');
            return { podcast_id: id, title, description, cover_image: coverImage };
        } catch (error) {
            throw new Error(`Error updating podcast: ${error.message}`);
        }
    },

    /**
     * Deletes a podcast from the database by its ID.
     * @param {number} id - ID of the podcast to delete.
     * @returns {Object} Confirmation of the deletion.
     * @throws {Error} If the podcast is not found or the database operation fails.
     */
    deletePodcast: async (id) => {
        const query = `DELETE FROM podcasts WHERE podcast_id = ?`;
        const params = [id];

        try {
            const result = await db.query(query, params);
            if (result.affectedRows === 0) throw new Error('Podcast not found');
            return { podcast_id: id };
        } catch (error) {
            throw new Error(`Error deleting podcast: ${error.message}`);
        }
    }
};

module.exports = podcastService;