const db = require('../config/db');
const Joi = require('joi');

// Validation schema
const podcastSchema = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    cover_image: Joi.string().uri().allow('', null).optional()
});

const Podcast = {
    create: async (title, description, user_id, cover_image) => {
        const { error } = podcastSchema.validate({ title, description, cover_image }, { allowUnknown: true });
        if (error) throw new Error(`Validation failed: ${error.details[0].message}`);

        const query = `
            INSERT INTO podcasts (title, description, user_id, cover_image, created_at, updated_at)
            VALUES (?, ?, ?, ?, NOW(), NOW())
        `;
        const params = [title, description, user_id, cover_image];
        try {
            const result = await db.query(query, params);
            const podcast_id = result.insertId;
            return { podcast_id, title, description, user_id, cover_image };
        } catch (error) {
            throw new Error(`Error creating podcast: ${error.message}`);
        }
    },

    // Retrieve a podcast by ID
    findById: async (podcast_id) => {
        const query = `SELECT * FROM podcasts WHERE podcast_id = ?`;
        try {
            const [podcast] = await db.query(query, [podcast_id]);
            return podcast || null; // Ensure this returns null if not found
        } catch (error) {
            throw new Error(`Error fetching podcast: ${error.message}`);
        }
    },

    // Retrieve all podcasts
    findAll: async () => {
        const query = `SELECT * FROM podcasts ORDER BY created_at DESC`;
        try {
            const podcasts = await db.query(query);
            return podcasts;
        } catch (error) {
            throw new Error(`Error retrieving podcasts: ${error.message}`);
        }
    },

    // Update a podcast
    update: async (podcast_id, title, description, cover_image) => {
        const query = `
            UPDATE podcasts
            SET title = ?, description = ?, cover_image = ?, updated_at = NOW()
            WHERE podcast_id = ?
        `;
        const params = [title, description, cover_image, podcast_id];
        try {
            const result = await db.query(query, params);
            return { id: podcast_id, title, description, cover_image };
        } catch (error) {
            throw new Error(`Error updating podcast: ${error.message}`);
        }
    },

    // Delete a podcast
    delete: async (podcast_id) => {
        const query = `DELETE FROM podcasts WHERE podcast_id = ?`;
        try {
            const result = await db.query(query, [podcast_id]);
            if (result.affectedRows === 0) throw new Error("Podcast not found");
            return { success: true };
        } catch (error) {
            throw new Error(`Error deleting podcast: ${error.message}`);
        }
    }
};

module.exports = Podcast;
