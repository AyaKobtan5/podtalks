const db = require('../config/db'); // Import the database configuration for executing SQL queries.

/**
 * Creates a new playlist for a user.
 * @param {object} req - The request object containing user_id, name, and description in req.body.
 * @param {object} res - The response object used to return success message or error details.
 */
exports.createPlaylist = async (req, res) => {
  const { user_id, name, description } = req.body; // Extract playlist details from the request body.
  const query = `INSERT INTO playlists (user_id, name, description) VALUES (?, ?, ?)`; // SQL query to insert a new playlist.
  try {
    await db.query(query, [user_id, name, description]); // Execute the query with parameterized values.
    res.status(201).json({ message: 'Playlist created successfully' }); // Respond with success message.
  } catch (error) {
    res.status(500).json({ message: 'Failed to create playlist', error: error.message }); // Respond with server error.
  }
};

/**
 * Retrieves all playlists for a specific user.
 * @param {object} req - The request object containing userId in req.params.
 * @param {object} res - The response object used to return playlists or error details.
 */
exports.getUserPlaylists = async (req, res) => {
  const { userId } = req.params; // Extract userId from the route parameters.
  const query = `SELECT * FROM playlists WHERE user_id = ?`; // SQL query to fetch all playlists for a user.
  try {
    const playlists = await db.query(query, [userId]); // Execute the query with the userId.
    res.json(playlists); // Respond with the list of playlists.
  } catch (error) {
    res.status(500).json({ message: 'Failed to retrieve playlists', error: error.message }); // Respond with server error.
  }
};

/**
 * Adds a podcast to a playlist.
 * @param {object} req - The request object containing playlist_id and podcast_id in req.body.
 * @param {object} res - The response object used to confirm the addition or return error details.
 */
exports.addPodcastToPlaylist = async (req, res) => {
  const { playlist_id, podcast_id } = req.body; // Extract playlist ID and podcast ID from the request body.
  const query = `INSERT INTO playlist_podcasts (playlist_id, podcast_id) VALUES (?, ?)`; // SQL query to add a podcast to a playlist.
  try {
    await db.query(query, [playlist_id, podcast_id]); // Execute the query with parameterized values.
    res.json({ message: 'Podcast added to playlist successfully' }); // Respond with success message.
  } catch (error) {
    res.status(500).json({ message: 'Failed to add podcast to playlist', error: error.message }); // Respond with server error.
  }
};

/**
 * Removes a podcast from a playlist.
 * @param {object} req - The request object containing playlist_id and podcast_id in req.body.
 * @param {object} res - The response object used to confirm the removal or return error details.
 */
exports.removePodcastFromPlaylist = async (req, res) => {
  const { playlist_id, podcast_id } = req.body; // Extract playlist ID and podcast ID from the request body.
  const query = `DELETE FROM playlist_podcasts WHERE playlist_id = ? AND podcast_id = ?`; // SQL query to remove a podcast from a playlist.
  try {
    await db.query(query, [playlist_id, podcast_id]); // Execute the query with parameterized values.
    res.json({ message: 'Podcast removed from playlist successfully' }); // Respond with success message.
  } catch (error) {
    res.status(500).json({ message: 'Failed to remove podcast from playlist', error: error.message }); // Respond with server error.
  }
};

/**
 * Deletes a playlist based on its ID.
 * @param {object} req - The request object containing playlistId in req.params.
 * @param {object} res - The response object used to confirm the deletion or return error details.
 */
exports.deletePlaylist = async (req, res) => {
  const { playlistId } = req.params; // Extract playlist ID from the route parameters.
  const query = `DELETE FROM playlists WHERE playlist_id = ?`; // SQL query to delete a playlist by its ID.
  try {
    await db.query(query, [playlistId]); // Execute the query with parameterized value.
    res.json({ message: 'Playlist deleted successfully' }); // Respond with success message.
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete playlist', error: error.message }); // Respond with server error.
  }
};
