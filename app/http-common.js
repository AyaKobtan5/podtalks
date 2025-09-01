import axios from "axios";

// Create an Axios instance with default settings
const http = axios.create({
  baseURL: "http://localhost:4000/api", // Base URL for your API
  headers: {
    "Content-Type": "application/json", // Ensure the content type is JSON
  },
});

// Export the configured Axios instance
export default http;
