const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require('path');
const { swaggerUi, swaggerSpec } = require('./swagger'); // Import Swagger modules
const WebSocket = require('ws');
// Initialize dotenv to load environment variables
dotenv.config();

const app = express(); // Create an Express application

// Middleware setup
const fileUpload = require('express-fileupload');
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // Static files for uploads
app.use(cors()); // Enable CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*'); // Or replace '*' with your domain
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  next();
});
app.use(express.json()); // Parse JSON requests
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded data
app.use(fileUpload()); // File upload middleware

// Swagger documentation setup
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
console.log("Swagger documentation available at http://localhost:5001/api-docs");

// Route imports
const userRoutes = require("./Routes/userRoutes");
const authRoutes = require("./Routes/authRoutes");
const podcastRoutes = require("./Routes/podcastRoutes");
const episodeRoutes = require("./Routes/episodeRoutes");
const spotifyRoutes = require("./Routes/spotifyRoutes");
const { errorHandle } = require("./Middleware/errorHandle");

// Register routes
app.use("/api/users", userRoutes); // User routes
app.use("/api/podcasts", podcastRoutes); // Podcast routes
app.use("/api/auth", authRoutes); // Authentication routes
app.use("/api/episodes", episodeRoutes); // Episode routes
app.use("/api/spotify", spotifyRoutes); // Spotify API routes

// Public route to check API status
app.get("/", (req, res) => {
  res.send("PodTalks API running!");
});

// Error handler middleware
app.use(errorHandle);

// Server setup
const PORT = process.env.APP_PORT || 5001; // Use APP_PORT from .env, fallback to 5001
const server = app.listen(PORT, () => {
  console.log(`====================================`);
  console.log(`Server running on port ${PORT}`);
  console.log(`Swagger UI available at http://localhost:${PORT}/api-docs`);
  console.log(`====================================`);
});

// WebSocket setup
const wss = new WebSocket.Server({ server });

// Store all connected clients
let clients = [];

wss.on('connection', (ws) => {
  console.log('Client connected');
  clients.push(ws); // Add the new client to the list

  // Listen for messages from the client
  ws.on('message', (message) => {
    console.log('Received:', message);

    // Broadcast the message to all connected clients
    clients.forEach(client => {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(message); // Send the message to all clients except the sender
      }
    });
  });

  // Send a welcome message to the client
  ws.send('Welcome to WebSocket server');

  // Remove the client from the list when it disconnects
  ws.on('close', () => {
    clients = clients.filter(client => client !== ws);
  });
});
