const SpotifyWebApi = require("spotify-web-api-node");

// Initialize the Spotify API client
const spotifyApi = new SpotifyWebApi({
  clientId: process.env.SPOTIFY_CLIENT_ID,
  clientSecret: process.env.SPOTIFY_CLIENT_SECRET,
  redirectUri: process.env.SPOTIFY_REDIRECT_URI || "http://localhost:8888/callback"
});

// Helper function to refresh the Spotify access token
const refreshAccessToken = async () => {
  try {
    const data = await spotifyApi.refreshAccessToken();
    spotifyApi.setAccessToken(data.body['access_token']);
    console.log('The access token has been refreshed!');
    // Save the new access token and refresh token (if returned) to your database here
    return data.body['access_token'];
  } catch (error) {
    console.error('Could not refresh the access token', error);
    throw new Error('Failed to refresh the access token');
  }
};

// Middleware for Spotify authentication
const spotifyAuthMiddleware = async (req, res, next) => {
  try {
    // Check and refresh token if necessary
    if (spotifyApi.getAccessToken()) {
      const expiresIn = new Date(spotifyApi.getTokenExpirationEpoch() * 1000);
      if (expiresIn < new Date()) {
        console.log('Access token has expired, refreshing...');
        await refreshAccessToken();
      }
    }

    // Extract the authorization header
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
      return res.status(401).json({ message: "Spotify access token missing" });
    }

    // Set the access token on the Spotify API client
    const token = authHeader.split(" ")[1];
    spotifyApi.setAccessToken(token);

    // Proceed with the Spotify API call
    next();
  } catch (error) {
    console.error("Spotify authentication error:", error);
    res.status(401).json({
      message: "Spotify authentication failed",
      error: error.message
    });
  }
};

module.exports = spotifyAuthMiddleware;
