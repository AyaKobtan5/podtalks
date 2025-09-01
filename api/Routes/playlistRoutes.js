// routes/playlistsRoutes.js
const express = require('express');
const router = express.Router();
const playlistsController = require('../Controllers/playlistsController');

/**
 * @swagger
 * tags:
 *   name: Playlists
 *   description: Managing user playlists
 */

/**
 * @swagger
 * /playlists:
 *   post:
 *     summary: Create a new playlist
 *     tags: [Playlists]
 *     requestBody:
 *       required: true
 *       description: Playlist data
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_id
 *               - name
 *             properties:
 *               user_id:
 *                 type: integer
 *                 example: 1
 *               name:
 *                 type: string
 *                 example: My Favorites
 *               description:
 *                 type: string
 *                 example: A collection of my favorite podcasts.
 *     responses:
 *       201:
 *         description: Playlist created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Playlist created successfully
 *                 playlist:
 *                   $ref: '#/components/schemas/Playlist'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Validation error message
 *       500:
 *         description: Failed to create playlist
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Failed to create playlist
 */
router.post('/', playlistsController.createPlaylist);

/**
 * @swagger
 * /playlists/{userId}:
 *   get:
 *     summary: Retrieve all playlists for a specific user
 *     tags: [Playlists]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the user
 *     responses:
 *       200:
 *         description: List of user playlists
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 playlists:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Playlist'
 *       404:
 *         description: No playlists found for this user
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: No playlists found for this user
 *       500:
 *         description: Failed to retrieve playlists
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Failed to retrieve playlists
 */
router.get('/:userId', playlistsController.getUserPlaylists);

/**
 * @swagger
 * /playlists/addPodcast:
 *   post:
 *     summary: Add a podcast to a playlist
 *     tags: [Playlists]
 *     requestBody:
 *       required: true
 *       description: Data to add a podcast to a playlist
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - playlist_id
 *               - podcast_id
 *             properties:
 *               playlist_id:
 *                 type: integer
 *                 example: 401
 *               podcast_id:
 *                 type: integer
 *                 example: 101
 *     responses:
 *       200:
 *         description: Podcast added to playlist successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Podcast added to playlist successfully
 *       400:
 *         description: Podcast already in playlist or validation error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Podcast already in playlist
 *       500:
 *         description: Failed to add podcast to playlist
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Failed to add podcast to playlist
 */
router.post('/addPodcast', playlistsController.addPodcastToPlaylist);

/**
 * @swagger
 * /playlists/removePodcast:
 *   delete:
 *     summary: Remove a podcast from a playlist
 *     tags: [Playlists]
 *     requestBody:
 *       required: true
 *       description: Data to remove a podcast from a playlist
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - playlist_id
 *               - podcast_id
 *             properties:
 *               playlist_id:
 *                 type: integer
 *                 example: 401
 *               podcast_id:
 *                 type: integer
 *                 example: 101
 *     responses:
 *       200:
 *         description: Podcast removed from playlist successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Podcast removed from playlist successfully
 *       404:
 *         description: Podcast not found in playlist
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Podcast not found in playlist
 *       500:
 *         description: Failed to remove podcast from playlist
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Failed to remove podcast from playlist
 */
router.delete('/removePodcast', playlistsController.removePodcastFromPlaylist);

/**
 * @swagger
 * /playlists/{playlistId}:
 *   delete:
 *     summary: Delete a playlist
 *     tags: [Playlists]
 *     parameters:
 *       - in: path
 *         name: playlistId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the playlist to delete
 *     responses:
 *       200:
 *         description: Playlist deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Playlist deleted successfully
 *       404:
 *         description: Playlist not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Playlist not found
 *       500:
 *         description: Failed to delete playlist
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Failed to delete playlist
 */
router.delete('/:playlistId', playlistsController.deletePlaylist);

module.exports = router;
