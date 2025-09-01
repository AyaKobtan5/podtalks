const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

// Swagger definition
const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'PodTalks API',
    version: '1.0.0',
    description: 'API documentation for the PodTalks application',
  },
  servers: [
    {
      url: 'http://localhost:5001', 
    },
  ],
  components: {
    securitySchemes: {
      BearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
    schemas: {
      User: {
        type: 'object',
        properties: {
          userId: { type: 'integer', description: 'Unique identifier for the user', example: 1 },
          username: { type: 'string', description: 'Username of the user', example: 'john_doe' },
          email: { type: 'string', description: 'Email address of the user', example: 'john@example.com' },
          profileImage: { type: 'string', format: 'uri', description: "User's profile image URL", example: 'http://example.com/image.jpg' },
        },
        required: ['userId', 'username', 'email'],
      },
      Podcast: {
        type: 'object',
        properties: {
          podcast_id: { type: 'integer', description: 'Podcast ID', example: 1 },
          title: { type: 'string', description: 'Podcast title', example: 'Tech Talks' },
          description: { type: 'string', description: 'Podcast description', example: 'Podcast about technology' },
          user_id: { type: 'integer', description: 'Owner of the podcast', example: 1 },
          cover_image: { type: 'string', format: 'uri', description: 'Cover image URL', example: 'http://example.com/cover.jpg' },
          created_at: { type: 'string', format: 'date-time', description: 'Creation date', example: '2024-01-01T00:00:00Z' },
        },
        required: ['podcast_id', 'title', 'description', 'user_id'],
      },
      Episode: {
        type: 'object',
        properties: {
          episode_id: { type: 'integer', description: 'Episode ID', example: 1 },
          title: { type: 'string', description: 'Episode title', example: 'Intro to PodTalks' },
          description: { type: 'string', description: 'Episode description', example: 'Introduction to the app' },
          podcast_id: { type: 'integer', description: 'Podcast the episode belongs to', example: 1 },
          audio_url: { type: 'string', format: 'uri', description: 'Audio file URL', example: 'http://example.com/audio.mp3' },
          duration: { type: 'integer', description: 'Episode duration in minutes', example: 30 },
        },
        required: ['episode_id', 'title', 'description', 'podcast_id', 'duration'],
      },
      Notification: {
        type: 'object',
        properties: {
          notification_id: { type: 'integer', description: 'Notification ID', example: 1 },
          user_id: { type: 'integer', description: 'Recipient user ID', example: 1 },
          message: { type: 'string', description: 'Notification message', example: 'New episode available' },
          type: { type: 'string', description: 'Type of notification', example: 'info' },
          is_read: { type: 'boolean', description: 'If the notification was read', example: false },
          created_at: { type: 'string', format: 'date-time', description: 'Notification creation date', example: '2024-01-01T00:00:00Z' },
        },
        required: ['notification_id', 'user_id', 'message', 'type'],
      },
      Playlist: {
        type: 'object',
        properties: {
          playlist_id: { type: 'integer', description: 'Playlist ID', example: 1 },
          user_id: { type: 'integer', description: 'Owner of the playlist', example: 1 },
          name: { type: 'string', description: 'Playlist name', example: 'Favorites' },
          description: { type: 'string', description: 'Playlist description', example: 'My favorite podcasts' },
        },
        required: ['playlist_id', 'user_id', 'name'],
      },
      Rating: {
        type: 'object',
        properties: {
          rating_id: { type: 'integer', description: 'Rating ID', example: 1 },
          podcast_id: { type: 'integer', description: 'Podcast rated', example: 1 },
          user_id: { type: 'integer', description: 'User who gave the rating', example: 1 },
          rating: { type: 'integer', description: 'Rating value (1-5)', example: 5 },
          review: { type: 'string', description: 'Review text', example: 'Amazing podcast!' },
        },
        required: ['rating_id', 'podcast_id', 'user_id', 'rating'],
      },
    },
  },
  security: [
    {
      BearerAuth: [],
    },
  ],
};

// Swagger options
const options = {
  swaggerDefinition,
  apis: ['./Routes/*.js', './Controllers/*.js', './Models/*.js'],
};

const swaggerSpec = swaggerJsdoc(options);
module.exports = { swaggerUi, swaggerSpec };
