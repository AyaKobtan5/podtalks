const winston = require('winston'); // Import Winston for logging errors.

// Initialize Winston logger to handle error logging.
const logger = winston.createLogger({
  level: 'error', // Set the log level to 'error' to capture error-level messages and above.
  format: winston.format.combine(
    winston.format.timestamp(), // Include timestamps in the log messages.
    winston.format.json() // Use JSON format
  ),
  transports: [
    new winston.transports.Console(), // Log errors to the console.
    new winston.transports.File({ filename: 'error.log' }) // Log errors to a file named 'error.log'.
  ],
});

/**
 * Middleware to handle errors that occur during request processing.
 * @param {Error} err - The error object passed by the previous middleware or route handler.
 * @param {object} req - The incoming request object.
 * @param {object} res - The outgoing response object.
 * @param {function} next - The next middleware function in the stack.
 */
const errorHandle = (err, req, res, next) => {
  // Log the complete error stack for debugging purposes.
  logger.error(err.stack);

  // Determine the appropriate status code: use the status code in the error object or default to 500.
  const statusCode = err.statusCode || 500;

  // Prepare the error response object.
  const response = {
    success: false, // Indicate that the request was unsuccessful.
    message: err.message || 'Internal Server Error', // Use the error message or a default message.
  };

  // Optionally include the stack trace in the response if in development mode.
  if (process.env.NODE_ENV === 'development') {
    response.stack = err.stack;
  }

  // Send the error response with the determined status code.
  res.status(statusCode).json(response);
};

module.exports = { errorHandle }; 
