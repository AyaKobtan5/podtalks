// api/Validators/ratingValidator.js
const { body, validationResult } = require('express-validator');

/**
 * Validation rules for rating a podcast.
 * - Podcast ID must be provided and valid.
 * - Rating must be an integer between 1 and 5.
 */
const ratingValidator = [
    body('podcastId')
        .isMongoId().withMessage('Podcast ID must be a valid MongoDB ObjectId')
        .notEmpty().withMessage('Podcast ID is required'),
    body('rating')
        .isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
];

/**
 * Middleware to handle validation results.
 */
const validateRating = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

module.exports = { ratingValidator, validateRating };
