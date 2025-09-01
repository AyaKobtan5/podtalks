const API_URL = process.env.REACT_APP_SPOTIFY_API_URL || "http://localhost:5001/api/spotify";

// Abstracted function to handle API calls
async function makeApiCall(endpoint, options) {
  try {
    const url = `${API_URL}${endpoint}`;
    const response = await fetch(url, options);

    if (!response.ok) {
      // Provide more specific error information based on the status code
      switch (response.status) {
        case 401:
          throw new Error("Authorization failed. Please check your access token.");
        case 404:
          throw new Error("Requested resource not found.");
        default:
          throw new Error(`Failed to fetch data from ${endpoint} with status ${response.status}`);
      }
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching data from ${endpoint}:`, error.message);
    throw error;  // Re-throw to handle it further up the call stack if necessary
  }
}

// Function to fetch all podcasts
export const fetchPodcastsFromSpotify = () => {
  return makeApiCall('/podcasts', {
    method: "GET",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("spotify_access_token")}`,
    },
  });
};

// Function to fetch all categories
export const fetchCategoriesFromSpotify = () => {
  return makeApiCall('/categories', {
    method: "GET",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("spotify_access_token")}`,
    },
  });
};

// Function to fetch podcasts by genre
export const fetchPodcastsByGenre = (genreId) => {
  return makeApiCall(`/categories/${genreId}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("spotify_access_token")}`,
    },
  });
}

const SpotifyWebApi = require("spotify-web-api-node");

// Initialize the Spotify API client
const spotifyApi = new SpotifyWebApi({
  clientId: process.env.SPOTIFY_CLIENT_ID,
  clientSecret: process.env.SPOTIFY_CLIENT_SECRET,
  redirectUri: process.env.SPOTIFY_REDIRECT_URI || "http://localhost:8888/callback",
});

// Function to refresh the Spotify access token
async function refreshToken() {
  try {
    const data = await spotifyApi.refreshAccessToken();
    spotifyApi.setAccessToken(data.body['access_token']);
    console.log('The access token has been refreshed.');
    return data.body['access_token'];
  } catch (error) {
    console.error('Could not refresh access token', error);
    throw error;
  }
}

module.exports = { spotifyApi, refreshToken };


