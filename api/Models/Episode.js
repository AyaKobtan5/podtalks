const db = require('../db'); // Import the database configuration and connection object.

/**
 * Creates a new episode.
 * @param {string} title - Title of the episode.
 * @param {string} description - Description of the episode.
 * @param {number} podcast_id - The ID of the podcast to which the episode belongs.
 * @param {string} audio_url - URL of the episode's audio content.
 * @param {number} duration - Duration of the episode in minutes.
 * @returns {Object} The newly created episode object.
 * @throws {Error} If the podcast does not exist or episode title is duplicate.
 */
const createEpisode = async (title, description, podcast_id, audio_url, duration) => {
    // Check if the podcast exists in the database.
    const podcastExistsQuery = 'SELECT * FROM podcasts WHERE podcast_id = ?';
    const podcastExists = await db.query(podcastExistsQuery, [podcast_id]);
    if (podcastExists.length === 0) {
        throw new Error('Podcast not found, cannot create episode');
    }

    // Check for duplicate episode title within the same podcast.
    const duplicateCheckQuery = 'SELECT * FROM episodes WHERE title = ? AND podcast_id = ?';
    const duplicate = await db.query(duplicateCheckQuery, [title, podcast_id]);
    if (duplicate.length > 0) {
        throw new Error('Duplicate episode title for the same podcast');
    }

    // Insert the new episode into the database.
    const sql = `INSERT INTO episodes (title, description, podcast_id, audio_url, duration, publish_date, play_count, download_count)
                 VALUES (?, ?, ?, ?, ?, NOW(), 0, 0)`;
    const params = [title, description, podcast_id, audio_url, duration];
    try {
        const result = await db.query(sql, params);
        return { episode_id: result.insertId, title, description, podcast_id, audio_url, duration };
    } catch (error) {
        throw new Error('Error creating episode: ' + error.message);
    }
};

/**
 * Retrieves all episodes.
 * @returns {Array} List of all episodes.
 * @throws {Error} If there is a problem retrieving episodes.
 */
const getAllEpisodes = async () => {
    const sql = `SELECT * FROM episodes`;
    try {
        const results = await db.query(sql);
        return results; // Return all episodes.
    } catch (error) {
        throw new Error('Error retrieving episodes: ' + error.message);
    }
};

/**
 * Retrieves a specific episode by its ID.
 * @param {number} episodeId - The ID of the episode to retrieve.
 * @returns {Object} The requested episode or null if not found.
 * @throws {Error} If there is a problem retrieving the episode.
 */
const getEpisodeById = async (episodeId) => {
    const sql = `SELECT * FROM episodes WHERE episode_id = ?`;
    const params = [episodeId];
    try {
        const result = await db.query(sql, params);
        return result; // Return the found episode.
    } catch (error) {
        throw new Error('Error retrieving episode: ' + error.message);
    }
};

/**
 * Updates an existing episode.
 * @param {number} episodeId - The ID of the episode to update.
 * @param {string} title - New title of the episode.
 * @param {string} description - New description of the episode.
 * @param {string} audio_url - New audio URL of the episode.
 * @param {number} duration - New duration of the episode.
 * @returns {Object} Result of the update operation.
 * @throws {Error} If there is a problem updating the episode.
 */
const updateEpisode = async (episodeId, title, description, audio_url, duration) => {
    const sql = `UPDATE episodes 
                 SET title = ?, description = ?, audio_url = ?, duration = ? 
                 WHERE episode_id = ?`;
    const params = [title, description, audio_url, duration, episodeId];
    try {
        const result = await db.query(sql, params);
        return result; // Return the result of the update.
    } catch (error) {
        throw new Error('Error updating episode: ' + error.message);
    }
};

/**
 * Deletes an episode by its ID.
 * @param {number} episodeId - The ID of the episode to delete.
 * @returns {Object} Result of the deletion operation.
 * @throws {Error} If there is a problem deleting the episode.
 */
const deleteEpisode = async (episodeId) => {
    const sql = `DELETE FROM episodes WHERE episode_id = ?`;
    const params = [episodeId];
    try {
        const result = await db.query(sql, params);
        return result; // Return the result of the deletion.
    } catch (error) {
        throw new Error('Error deleting episode: ' + error.message);
    }
};

module.exports = {
    createEpisode,
    getAllEpisodes,
    getEpisodeById,
    updateEpisode,
    deleteEpisode,
};
