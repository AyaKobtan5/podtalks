const express = require('express');
const episodeController = require('../Controllers/episodeController');
const authMiddleware = require('../Middleware/authMiddleware');
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Episodes
 *   description: API endpoints for managing podcast episodes
 */

/**
 * @swagger
 * /episodes:
 *   post:
 *     summary: Create a new episode
 *     tags: [Episodes]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - podcast_id
 *               - duration
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               podcast_id:
 *                 type: integer
 *               audio_url:
 *                 type: string
 *                 format: uri
 *                 description: Optional audio URL
 *               duration:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Episode created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Episode'
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post('/', authMiddleware, episodeController.createEpisode);

/**
 * @swagger
 * /episodes/podcast/{podcastId}:
 *   get:
 *     summary: Retrieve all episodes for a specific podcast
 *     tags: [Episodes]
 *     parameters:
 *       - in: path
 *         name: podcastId
 *         required: true
 *         schema:
 *           type: integer
 *         description: Unique identifier of the podcast
 *     responses:
 *       200:
 *         description: A list of episodes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Episode'
 *       404:
 *         description: No episodes found for this podcast
 *       500:
 *         description: Server error
 */
router.get('/podcast/:podcastId', episodeController.getEpisodesByPodcastId);

/**
 * @swagger
 * /episodes/{id}:
 *   get:
 *     summary: Retrieve a specific episode by its ID
 *     tags: [Episodes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Unique identifier of the episode
 *     responses:
 *       200:
 *         description: Detailed information about the episode
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Episode'
 *       404:
 *         description: Episode not found
 *       500:
 *         description: Server error
 */
router.get('/:id', episodeController.getEpisodeById);

/**
 * @swagger
 * /episodes/{id}:
 *   put:
 *     summary: Update an existing episode
 *     tags: [Episodes]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Unique identifier of the episode to be updated
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               audio_url:
 *                 type: string
 *                 format: uri
 *               duration:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Episode updated successfully
 *       404:
 *         description: Episode not found
 *       500:
 *         description: Server error
 */
router.put('/:id', authMiddleware, episodeController.updateEpisode);

/**
 * @swagger
 * /episodes/{id}:
 *   delete:
 *     summary: Delete a specific episode
 *     tags: [Episodes]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Unique identifier of the episode to be deleted
 *     responses:
 *       200:
 *         description: Episode deleted successfully
 *       404:
 *         description: Episode not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', authMiddleware, episodeController.deleteEpisode);

module.exports = router;



