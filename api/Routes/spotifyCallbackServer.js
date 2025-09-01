// Routes/spotifyCallbackServer.js
const express = require('express');
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Spotify
 *   description: Spotify OAuth callbacks
 */

/**
 * @swagger
 * /spotify/callback:
 *   get:
 *     summary: Spotify OAuth callback
 *     tags: [Spotify]
 *     parameters:
 *       - in: query
 *         name: code
 *         required: false
 *         schema:
 *           type: string
 *         description: Authorization code returned by Spotify
 *     responses:
 *       200:
 *         description: Authorization code received
 *         content:
 *           text/plain:
 *             schema:
 *               type: string
 *               example: "Authorization code received. Check your console."
 *       400:
 *         description: No authorization code received
 *         content:
 *           text/plain:
 *             schema:
 *               type: string
 *               example: "No authorization code received."
 */
router.get('/callback', (req, res) => {
  const authCode = req.query.code || null;

  if (authCode) {
    console.log('Authorization Code:', authCode);
    res.send('Authorization code received. Check your console.');
  } else {
    res.send('No authorization code received.');
  }
});

module.exports = router;
