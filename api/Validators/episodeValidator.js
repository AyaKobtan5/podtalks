const { check, validationResult } = require('express-validator');

/**
 * Validation rules for creating an episode.
 * - Title must not be empty.
 * - Description must not be empty.
 * - Podcast ID must be provided and valid.
 */
const episodeValidation = [
    check('title')
        .notEmpty().withMessage('Title is required'),
    check('description')
        .notEmpty().withMessage('Description is required'),
    check('podcastId')
        .isInt().withMessage('Podcast ID must be a valid integer') 
        .notEmpty().withMessage('Podcast ID is required'),
];

/**
 * Middleware to handle validation results.
 */
const validateEpisode = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

module.exports = { episodeValidation, validateEpisode };
