// routes/favoritesRoutes.js
const express = require('express');
const router = express.Router();
const favoritesController = require('../Controllers/favoritesController');

/**
 * @swagger
 * tags:
 *   name: Favorites
 *   description: Managing user's favorite podcasts
 */

/**
 * @swagger
 * /favorites:
 *   post:
 *     summary: Add a podcast to the user's favorites
 *     tags: [Favorites]
 *     requestBody:
 *       required: true
 *       description: Favorite podcast data
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_id
 *               - podcast_id
 *             properties:
 *               user_id:
 *                 type: integer
 *                 example: 1
 *               podcast_id:
 *                 type: integer
 *                 example: 101
 *     responses:
 *       201:
 *         description: Podcast added to favorites
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Podcast added to favorites
 *                 favorite:
 *                   $ref: '#/components/schemas/Favorite'
 *       400:
 *         description: Podcast already favorited or validation error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Podcast already favorited
 *       500:
 *         description: Failed to add to favorites
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Failed to add to favorites
 */
router.post('/favorites', favoritesController.addFavorite);

/**
 * @swagger
 * /favorites/{userId}:
 *   get:
 *     summary: Retrieve all favorite podcasts for a specific user
 *     tags: [Favorites]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the user
 *     responses:
 *       200:
 *         description: List of favorite podcast IDs
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 favorites:
 *                   type: array
 *                   items:
 *                     type: integer
 *                     example: 101
 *       404:
 *         description: No favorites found for this user
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: No favorites found for this user
 *       500:
 *         description: Failed to get favorites
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Failed to get favorites
 */
router.get('/favorites/:userId', favoritesController.getFavorites);

/**
 * @swagger
 * /favorites/{userId}/{podcastId}:
 *   delete:
 *     summary: Remove a specific podcast from a user's favorites
 *     tags: [Favorites]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the user
 *       - in: path
 *         name: podcastId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the podcast to remove
 *     responses:
 *       200:
 *         description: Favorite removed
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Favorite removed
 *       404:
 *         description: Favorite not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Favorite not found
 *       500:
 *         description: Failed to remove favorite
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Failed to remove favorite
 */
router.delete('/favorites/:userId/:podcastId', favoritesController.removeFavorite);

module.exports = router;
