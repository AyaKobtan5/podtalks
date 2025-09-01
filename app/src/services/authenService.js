import axios from "axios";

// Base API URL for authentication operations
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5001/api/auth";

const AuthService = {
    // Function to register a new user
    register: async (userData) => {
        try {
            // Perform a POST request to the register endpoint
            const response = await axios.post(`${API_URL}/register`, userData);
            return response.data; // Return the response data from the server
        } catch (error) {
            // Throw a new error with a customized message if registration fails
            throw new Error(`Registration failed: ${error.response?.data?.message || "Please try again."} Status: ${error.response?.status}`);
        }
    },

    // Function to login a user
    login: async (credentials) => {
        try {
            // Perform a POST request to the login endpoint
            const response = await axios.post(`${API_URL}/login`, credentials);
            if (response.data.token) {
                // If a token is received, save it to localStorage
                localStorage.setItem("token", response.data.token); // Consider using sessionStorage for more security
            }
            return response.data; // Return the response data, including token if present
        } catch (error) {
            // Throw a new error with a customized message if login fails
            throw new Error(`Login failed: ${error.response?.data?.message || "Please try again."} Status: ${error.response?.status}`);
        }
    },

    // Function to logout a user
    logout: () => {
        localStorage.removeItem("token"); // Remove the user token from localStorage
    },
};

export default AuthService;
