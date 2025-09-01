import axios from "axios";
import { getTokenBearer } from "../utils/utils";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5001/api/episodes";

// Function to get authorization headers for secure API calls
const getAuthHeaders = () => ({
    headers: { Authorization: getTokenBearer() },
});

// Set a global timeout for all axios requests to avoid indefinite loading state
axios.defaults.timeout = 10000;

// Interceptor to handle global 401 Unauthorized responses from the server
axios.interceptors.response.use(
    response => response,
    error => {
        if (error.response?.status === 401) {
            console.error("Unauthorized - logging out...");
            localStorage.removeItem("token");
            window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);

// Check if a URL is accessible before attempting actions that depend on it
const checkUrlAccessibility = async (url) => {
    try {
        const response = await axios.head(url, getAuthHeaders());
        return response.status === 200;
    } catch (error) {
        console.error(`Accessibility check failed for URL: ${url}`, error);
        return false;
    }
};

const EpisodeService = {
    // Fetches all episodes using API
    getAll: async () => {
        try {
            const response = await axios.get(API_URL, getAuthHeaders());
            return response.data;
        } catch (error) {
            const errorMessage = error.response?.data?.message || "Failed to fetch episodes";
            console.error(errorMessage);
            throw new Error(errorMessage);
        }
    },

    // Fetches a single episode by its ID
    getById: async (id) => {
        try {
            const response = await axios.get(`${API_URL}/${id}`, getAuthHeaders());
            return response.data;
        } catch (error) {
            const errorMessage = error.response?.data?.message || "Failed to fetch episode";
            console.error(errorMessage);
            throw new Error(errorMessage);
        }
    },

    // Fetches episodes by their associated podcast ID
    getByPodcastId: async (podcastId) => {
        try {
            const response = await axios.get(`${API_URL}/podcast/${podcastId}`, getAuthHeaders());
            return response.data;
        } catch (error) {
            const errorMessage = error.response?.data?.message || "Failed to fetch episodes for podcast";
            console.error(errorMessage);
            throw new Error(errorMessage);
        }
    },

    // Creates a new episode
    create: async (episode) => {
        if (!await checkUrlAccessibility(episode.audioUrl)) {
            throw new Error("Audio URL is not accessible");
        }
        try {
            const response = await axios.post(API_URL, episode, getAuthHeaders());
            return response.data;
        } catch (error) {
            const errorMessage = error.response?.data?.message || "Failed to create episode";
            console.error(errorMessage);
            throw new Error(errorMessage);
        }
    },

    // Updates an existing episode by ID
    update: async (id, episode) => {
        if (!await checkUrlAccessibility(episode.audioUrl)) {
            throw new Error("Audio URL is not accessible");
        }
        try {
            const response = await axios.put(`${API_URL}/${id}`, episode, getAuthHeaders());
            return response.data;
        } catch (error) {
            const errorMessage = error.response?.data?.message || "Failed to update episode";
            console.error(errorMessage);
            throw new Error(errorMessage);
        }
    },

    // Deletes an episode by ID
    delete: async (id) => {
        try {
            await axios.delete(`${API_URL}/${id}`, getAuthHeaders());
        } catch (error) {
            const errorMessage = error.response?.data?.message || "Failed to delete episode";
            console.error(errorMessage);
            throw new Error(errorMessage);
        }
    },
};

export default EpisodeService;
