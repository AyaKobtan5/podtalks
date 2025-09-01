// routes/spotifyRoutes.js
const express = require("express");
const router = express.Router();
const SpotifyWebApi = require("spotify-web-api-node");
const spotifyAuthMiddleware = require("../Middleware/spotifyMiddleware");
const dotenv = require('dotenv');

dotenv.config();

// Configure Spotify API instance
const spotifyApi = new SpotifyWebApi({
  clientId: process.env.SPOTIFY_CLIENT_ID,
  clientSecret: process.env.SPOTIFY_CLIENT_SECRET,
  redirectUri: process.env.SPOTIFY_REDIRECT_URI
});

/**
 * @swagger
 * tags:
 *   name: Spotify
 *   description: Integrations with Spotify API
 */

/**
 * @swagger
 * /spotify/podcasts:
 *   get:
 *     summary: Fetch trending podcasts from Spotify
 *     tags: [Spotify]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: List of trending podcasts
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     example: "3QG9d1hE16o5t4hFOpZfp9"
 *                   name:
 *                     type: string
 *                     example: "Tech Talk"
 *                   description:
 *                     type: string
 *                     example: "A podcast about technology."
 *                   image:
 *                     type: string
 *                     format: uri
 *                     example: "http://example.com/image.jpg"
 *       400:
 *         description: Bad request
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Bad request
 *       500:
 *         description: Failed to fetch podcasts from Spotify
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Failed to fetch podcasts from Spotify
 *                 error:
 *                   type: string
 *                   example: Error message detailing the issue
 */
router.get("/podcasts", spotifyAuthMiddleware, async (req, res) => {
  try {
    const { body } = await spotifyApi.getShows(
      ["3QG9d1hE16o5t4hFOpZfp9", "6z4NLXyHPga1UmSJsPK7G1"], // Example Spotify show IDs
      { market: "US" }
    );
    res.json(body.shows);
  } catch (error) {
    console.error("Error fetching podcasts from Spotify:", error.message);
    res.status(500).json({ message: "Failed to fetch podcasts from Spotify", error: error.message });
  }
});

/**
 * @swagger
 * /spotify/categories:
 *   get:
 *     summary: Fetch podcast categories from Spotify
 *     tags: [Spotify]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: List of podcast categories
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     example: "123"
 *                   name:
 *                     type: string
 *                     example: "Technology"
 *       400:
 *         description: Bad request
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Bad request
 *       500:
 *         description: Failed to fetch categories from Spotify
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Failed to fetch categories from Spotify
 *                 error:
 *                   type: string
 *                   example: Error message detailing the issue
 */
router.get("/categories", spotifyAuthMiddleware, async (req, res) => {
  try {
    const { body } = await spotifyApi.getCategories({
      country: "US",
      locale: "en_US",
      limit: 10
    });
    res.json(body.categories.items);
  } catch (error) {
    console.error("Error fetching categories from Spotify:", error.message);
    res.status(500).json({ message: "Failed to fetch categories from Spotify", error: error.message });
  }
});

/**
 * @swagger
 * /spotify/search:
 *   get:
 *     summary: Search for podcasts on Spotify
 *     tags: [Spotify]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search query for podcasts
 *     responses:
 *       200:
 *         description: Search results for podcasts
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     example: "abc123"
 *                   name:
 *                     type: string
 *                     example: "Amazing Podcast"
 *                   description:
 *                     type: string
 *                     example: "An amazing podcast about various topics."
 *                   image:
 *                     type: string
 *                     format: uri
 *                     example: "http://example.com/image.jpg"
 *       400:
 *         description: Query parameter is missing
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Query parameter is required
 *       500:
 *         description: Failed to search for podcasts on Spotify
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Failed to search for podcasts on Spotify
 *                 error:
 *                   type: string
 *                   example: Error message detailing the issue
 */
router.get("/search", spotifyAuthMiddleware, async (req, res) => {
  const { query } = req.query; // Get the search query from the request
  if (!query) {
    return res.status(400).json({ message: "Query parameter is required" });
  }

  try {
    const { body } = await spotifyApi.searchShows(query, { market: "US", limit: 10 });
    const results = body.shows.items.map((item) => ({
      id: item.id,
      name: item.name,
      description: item.description,
      image: item.images[0]?.url || "/images/default_podcast.jpg", // Fallback for missing image
    }));
    res.json(results);
  } catch (error) {
    console.error("Error searching for podcasts on Spotify:", error.message);
    res.status(500).json({ message: "Failed to search for podcasts on Spotify", error: error.message });
  }
});

/**
 * @swagger
 * /spotify/categories/{id}:
 *   get:
 *     summary: Fetch podcasts by genre from Spotify
 *     tags: [Spotify]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Genre ID to fetch podcasts for
 *     responses:
 *       200:
 *         description: List of podcasts for the specified genre
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     example: "playlist123"
 *                   name:
 *                     type: string
 *                     example: "Top Tech Podcasts"
 *                   image:
 *                     type: string
 *                     format: uri
 *                     example: "http://example.com/image.jpg"
 *       500:
 *         description: Failed to fetch podcasts by genre from Spotify
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Failed to fetch podcasts by genre from Spotify
 *                 error:
 *                   type: string
 *                   example: Error message detailing the issue
 */
router.get("/categories/:id", spotifyAuthMiddleware, async (req, res) => {
  const { id } = req.params;
  try {
    const { body } = await spotifyApi.getPlaylistsForCategory(id, {
      country: "US",
      limit: 10
    });
    const playlists = body.playlists.items.map((item) => ({
      id: item.id,
      name: item.name,
      image: item.images[0].url
    }));
    res.json(playlists);
  } catch (error) {
    console.error(`Error fetching podcasts for genre ${id} from Spotify:`, error.message);
    res.status(500).json({ message: `Failed to fetch podcasts by genre ${id} from Spotify`, error: error.message });
  }
});

module.exports = router;
