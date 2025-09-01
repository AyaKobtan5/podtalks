import axios from "axios";
import { getTokenBearer } from "../utils/utils"; // Utility function to fetch the bearer token

// Define the base URL for user-related API calls, using an environment variable or a default value
const API_URL = "http://localhost:5001/api/users";

const UserService = {
    /**
     * Fetches the user's profile data from the server.
     * @returns {Promise<Object>} A promise that resolves to the user profile data.
     * @throws {Error} Throws an error if the request fails.
     */
    getProfile: async () => {
        try {
            // Perform a GET request to the server to fetch the user profile
            const response = await axios.get(`${API_URL}/me`, {
                headers: { Authorization: getTokenBearer() }, // Include the Authorization header with the bearer token
            });
            return response.data; // Return the data part of the response containing the user profile
        } catch (error) {
            // Handle errors by logging and re-throwing them
            const errorMessage = error?.response?.data?.message || "Failed to load user profile";
            console.error("Error fetching profile:", errorMessage);
            throw new Error(errorMessage);
        }
    },

    /**
     * Updates the user's profile data on the server.
     * @param {Object} userData - The new data for the user's profile.
     * @returns {Promise<Object>} A promise that resolves to the updated user profile data.
     * @throws {Error} Throws an error if the update fails.
     */
    updateProfile: async (userData) => {
        try {
            // Perform a PUT request to update the user profile with the new data
            const response = await axios.put(`${API_URL}/me`, userData, {
                headers: { Authorization: getTokenBearer() }, // Include the Authorization header with the bearer token
            });
            return response.data; // Return the data part of the response containing the updated user profile
        } catch (error) {
            // Handle errors by logging and re-throwing them
            const errorMessage = error?.response?.data?.message || "Failed to update profile";
            console.error("Error updating profile:", errorMessage);
            throw new Error(errorMessage);
        }
    },
};

export default UserService;
