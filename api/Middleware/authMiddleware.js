const jwt = require('jsonwebtoken'); // Import the JSON Web Token (JWT) library for token verification.

/**
 * Middleware to authenticate requests using a JWT.
 * @param {object} req - The incoming request object.
 * @param {object} res - The outgoing response object.
 * @param {function} next - The next middleware function in the request-response cycle.
 */
const authMiddleware = (req, res, next) => {
    // Retrieve the authorization header from the request.
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        // Respond with an error if the authorization header is missing.
        return res.status(401).json({ message: 'Authentication failed. Missing token.' });
    }

    // Extract the token from the authorization header (Bearer <token> format).
    const token = authHeader.split(' ')[1];
    if (!token) {
        // Respond with an error if the token format is invalid or missing.
        return res.status(401).json({ message: 'Authentication failed. Invalid token format.' });
    }

    try {
        // Verify the token using the secret key from environment variables.
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach the decoded user ID to the request object for use in subsequent middleware or routes.
        req.user = { user_id: decoded.id };
        console.log('Authentication successful for user ID:', req.user.user_id);

        // Call the next middleware or route handler.
        next();
    } catch (error) {
        // Log the error and respond with an authentication failure message if token verification fails.
        console.error('JWT verification failed:', error.message);
        return res.status(401).json({ message: 'Authentication failed. Invalid or expired token.' });
    }
};

module.exports = authMiddleware;
