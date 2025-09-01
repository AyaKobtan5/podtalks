// routes/ratingRoutes.js
const express = require('express');
const router = express.Router();
const ratingController = require('../Controllers/ratingController');
const authMiddleware = require('../Middleware/authMiddleware');
const { ratingValidator, validateRating } = require('../Validators/ratingValidator');

/**
 * @swagger
 * tags:
 *   name: Ratings
 *   description: Managing podcast ratings
 */

/**
 * @swagger
 * /ratings:
 *   post:
 *     summary: Submit a rating for a podcast
 *     tags: [Ratings]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       description: Rating data
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - podcastId
 *               - rating
 *             properties:
 *               podcastId:
 *                 type: integer
 *                 example: 101
 *               rating:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 5
 *                 example: 5
 *               review:
 *                 type: string
 *                 example: Great podcast with insightful content!
 *     responses:
 *       201:
 *         description: Rating submitted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Rating submitted successfully
 *                 rating:
 *                   $ref: '#/components/schemas/Rating'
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
 *         description: Failed to submit rating
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Failed to submit rating
 */
router.post('/', authMiddleware, ratingValidator, validateRating, ratingController.ratePodcast);

/**
 * @swagger
 * /ratings/{podcastId}:
 *   get:
 *     summary: Get all ratings for a specific podcast
 *     tags: [Ratings]
 *     parameters:
 *       - in: path
 *         name: podcastId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the podcast
 *     responses:
 *       200:
 *         description: List of ratings
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ratings:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Rating'
 *       404:
 *         description: No ratings found for this podcast
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: No ratings found for this podcast
 *       500:
 *         description: Error retrieving ratings
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Error retrieving ratings
 */
router.get('/:podcastId', ratingController.getRatingsByPodcast);

/**
 * @swagger
 * /ratings/{podcastId}/average:
 *   get:
 *     summary: Get the average rating of a podcast
 *     tags: [Ratings]
 *     parameters:
 *       - in: path
 *         name: podcastId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the podcast
 *     responses:
 *       200:
 *         description: Average rating of the podcast
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 averageRating:
 *                   type: number
 *                   format: float
 *                   example: 4.5
 *       500:
 *         description: Error calculating average rating
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Error calculating average rating
 */
router.get('/:podcastId/average', ratingController.getAverageRating);

module.exports = router;
