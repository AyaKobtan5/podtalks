// Base URL for Spotify-related backend API interactions
const API_URL = process.env.REACT_APP_SPOTIFY_API_URL || 'http://localhost:5001/api/spotify';

/**
 * Fetches podcasts from Spotify using the provided access token.
 * @param {string} accessToken - The Spotify access token required for authentication.
 * @returns {Promise<Array>} A promise that resolves with the list of podcasts from Spotify.
 * @throws {Error} Throws an error if there is no access token or if fetching podcasts fails.
 */
export const fetchPodcastsFromSpotify = async (accessToken) => {
    try {
        if (!accessToken) {
            throw new Error('Access token is missing'); // Ensures an access token is provided
        }

        const response = await fetch(`${API_URL}/podcasts`, {
            method: 'GET',
            headers: { Authorization: `Bearer ${accessToken}` },
        });

        if (!response.ok) {
            const errorData = await response.json();
            const errorMessage = errorData.message || 'Failed to fetch podcasts';
            throw new Error(errorMessage);
        }

        const podcasts = await response.json();
        if (!Array.isArray(podcasts)) {
            throw new Error('Invalid data format received from Spotify');
        }

        return podcasts;
    } catch (error) {
        console.error('Error fetching podcasts from Spotify:', error);
        throw error; // Rethrow the error for handling by the caller
    }
};

/**
 * Retrieves the Spotify access token from local storage.
 * @returns {string} The Spotify access token stored in local storage.
 */
export const getAccessToken = () => {
    return localStorage.getItem('spotify_access_token');
};

/**
 * Saves the Spotify access token to local storage.
 * @param {string} token - The Spotify access token to store.
 */
export const setAccessToken = (token) => {
    localStorage.setItem('spotify_access_token', token);
};

/**
 * Clears the Spotify access token from local storage.
 */
export const clearAccessToken = () => {
    localStorage.removeItem('spotify_access_token');
};

/**
 * Performs a search for podcasts on Spotify based on a query string.
 * @param {string} query - The search query string.
 * @returns {Promise<Array>} A promise that resolves with the search results.
 * @throws {Error} Throws an error if the search fails.
 */
export const searchPodcastsFromSpotify = async (query) => {
    try {
        const response = await fetch(`${API_URL}/search?query=${query}`, {
            method: "GET",
            headers: { Authorization: `Bearer ${getAccessToken()}` },
        });

        if (!response.ok) {
            throw new Error("Failed to fetch search results");
        }

        return await response.json();
    } catch (error) {
        console.error("Error searching for podcasts:", error);
        throw error;
    }
};

/**
 * Checks if the current Spotify access token has expired.
 * @returns {boolean} True if the token has expired, otherwise false.
 */
export const isTokenExpired = () => {
    const token = getAccessToken();
    if (!token) return true;

    try {
        const decodedToken = JSON.parse(atob(token.split('.')[1])); // Decode base64 Url JWT to JSON
        const expirationTime = decodedToken.exp * 1000; // Convert the expiration time from seconds to milliseconds
        const currentTime = Date.now();
        return currentTime >= expirationTime;
    } catch (error) {
        console.error('Error checking token expiration:', error);
        return true; // Assume true if there's an error decoding the token
    }
};
