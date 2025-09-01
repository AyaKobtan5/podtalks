import axios from "axios";
import { getTokenBearer } from "../utils/utils"; // Import utility function to get auth token

// Base API URL for podcast operations
const API_URL = "http://localhost:5001/api/podcasts";

/**
 * Helper function to generate the Authorization headers for authenticated requests.
 * @returns {object} - Headers object with Authorization token.
 */
const getAuthHeaders = () => ({
    headers: { Authorization: getTokenBearer(),'Content-Type': 'multipart/form-data', },
});

/**
 * Handles errors from API requests.
 * @param {object} error - The error object received from an axios catch block.
 * @returns {string} - A string with the error message to be thrown.
 */
const handleError = (error) => {
    const errorMessage = error.response?.data?.message || error.message || "Something went wrong";
    console.error(errorMessage); // Log the error message for debugging
    return errorMessage;
};

/**
 * Generic function to perform HTTP requests using axios with error handling.
 * @param {string} method - The HTTP method ('GET', 'POST', 'PUT', 'DELETE').
 * @param {string} url - The URL to which the request is sent.
 * @param {object} [data] - Optional data object for 'POST' and 'PUT' requests.
 * @returns {Promise<any>} - The data from the response of the HTTP request.
 * @throws {Error} - Throws an error if the request fails.
 */
const apiRequest = async (method, url, data = null) => {
    try {
        const config = getAuthHeaders();
        let response;
        switch (method) {
            case "GET":
                response = await axios.get(url, config);
                break;
            case "POST":
                response = await axios.post(url, data, config);
                break;
            case "PUT":
                response = await axios.put(url, data, config);
                break;
            case "DELETE":
                response = await axios.delete(url, config);
                break;
            default:
                throw new Error("Invalid HTTP method");
        }
        return response.data;
    } catch (error) {
        throw new Error(handleError(error));
    }
};

// Implementation of specific API calls related to podcasts
const PodcastService = {
    /**
     * Fetches all podcasts.
     * @returns {Promise<Array>} - A promise that resolves with an array of all podcasts.
     */
    getAll: async () => {
        return apiRequest("GET", API_URL);
    },

    /**
     * Fetches a specific podcast by ID.
     * @param {number} id - The ID of the podcast to retrieve.
     * @returns {Promise<Object>} - A promise that resolves with the details of the podcast.
     * @throws {Error} - Throws an error if ID is not provided.
     */
    getById: async (id) => {
        if (!id) throw new Error("Podcast ID is required to fetch podcast details.");
        return apiRequest("GET", `${API_URL}/${id}`);
    },

    /**
     * Creates a new podcast with the provided data.
     * @param {object} podcast - The podcast data to create.
     * @returns {Promise<Object>} - A promise that resolves with the created podcast data.
     * @throws {Error} - Throws an error if title is not provided.
     */
    create: async (podcast) => {
        if (!podcast.get('title')) throw new Error("Title is required for creating a podcast.");
        return apiRequest("POST", API_URL, podcast);
    },

    /**
     * Updates an existing podcast with the provided data.
     * @param {number} id - The ID of the podcast to update.
     * @param {object} podcast - The new podcast data for the update.
     * @returns {Promise<Object>} - A promise that resolves with the updated podcast data.
     * @throws {Error} - Throws an error if ID or title is not provided.
     */
    update: async (id, podcast) => {
        if (!id) throw new Error("Podcast ID is required for updating a podcast.");
        if (!podcast.title) throw new Error("Title is required for updating a podcast.");
        return apiRequest("PUT", `${API_URL}/${id}`, podcast);
    },

    /**
     * Deletes a podcast by its ID.
     * @param {number} id - The ID of the podcast to delete.
     * @returns {Promise<void>} - A promise that resolves when the podcast is deleted.
     * @throws {Error} - Throws an error if the podcast ID is not provided.
     */
    delete: async (id) => {
        if (!id) throw new Error("Podcast ID is required to delete a podcast.");
        return apiRequest("DELETE", `${API_URL}/${id}`);
    },
};

export default PodcastService;
