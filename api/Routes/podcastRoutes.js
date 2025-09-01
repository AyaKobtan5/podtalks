// routes/podcastRoutes.js
const express = require('express');
const router = express.Router();
const podcastController = require('../Controllers/podcastController');
const authMiddleware = require('../Middleware/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Podcasts
 *   description: Managing podcasts
 */

/**
 * @swagger
 * /podcasts:
 *   post:
 *     summary: Create a new podcast
 *     tags: [Podcasts]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       description: Podcast data with optional video file
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *             properties:
 *               title:
 *                 type: string
 *                 example: My Awesome Podcast
 *               description:
 *                 type: string
 *                 example: A podcast about awesome things.
 *               cover_image:
 *                 type: string
 *                 format: uri
 *                 example: http://example.com/cover.jpg
 *               videoFile:
 *                 type: string
 *                 format: binary
 *                 description: Video file for the podcast
 *     responses:
 *       201:
 *         description: Podcast created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Podcast created successfully
 *                 podcast:
 *                   $ref: '#/components/schemas/Podcast'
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
 *         description: Failed to create podcast
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Failed to create podcast
 */
router.post('/', authMiddleware, podcastController.createPodcast);

/**
 * @swagger
 * /podcasts:
 *   get:
 *     summary: Retrieve all podcasts
 *     tags: [Podcasts]
 *     responses:
 *       200:
 *         description: List of all podcasts
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Podcast'
 *       500:
 *         description: Error retrieving podcasts
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Error retrieving podcasts
 */
router.get('/', podcastController.getPodcasts);

/**
 * @swagger
 * /podcasts/{id}:
 *   get:
 *     summary: Get a podcast by ID
 *     tags: [Podcasts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the podcast
 *     responses:
 *       200:
 *         description: Podcast details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 podcast:
 *                   $ref: '#/components/schemas/Podcast'
 *       404:
 *         description: Podcast not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Podcast not found
 *       500:
 *         description: Error retrieving podcast
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Error retrieving podcast
 */
router.get('/:id', podcastController.getPodcastById);

/**
 * @swagger
 * /podcasts/{id}:
 *   put:
 *     summary: Update a podcast
 *     tags: [Podcasts]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the podcast to update
 *     requestBody:
 *       required: true
 *       description: Updated podcast data
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Updated Podcast Title
 *               description:
 *                 type: string
 *                 example: Updated description.
 *               cover_image:
 *                 type: string
 *                 format: uri
 *                 example: http://example.com/new_cover.jpg
 *     responses:
 *       200:
 *         description: Podcast updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Podcast updated successfully
 *                 podcast:
 *                   $ref: '#/components/schemas/Podcast'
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
 *       404:
 *         description: Podcast not found or no update needed
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Podcast not found or no update needed
 *       500:
 *         description: Failed to update podcast
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Failed to update podcast
 */
router.put('/:id', authMiddleware, podcastController.updatePodcast);

/**
 * @swagger
 * /podcasts/{id}:
 *   delete:
 *     summary: Delete a podcast
 *     tags: [Podcasts]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the podcast to delete
 *     responses:
 *       200:
 *         description: Podcast deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Podcast deleted successfully
 *       404:
 *         description: Podcast not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Podcast not found
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Internal server error
 */
router.delete('/:id', authMiddleware, podcastController.deletePodcast);

module.exports = router;
