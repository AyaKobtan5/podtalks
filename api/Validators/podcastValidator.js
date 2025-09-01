// api/Validators/podcastValidator.js
const { check, validationResult } = require('express-validator');

/**
 * Validation rules for creating or updating a podcast.
 * - Title must not be empty.
 * - Description must not be empty.
 */
const podcastValidation = [
    check('title')
        .notEmpty().withMessage('Title is required'),
    check('description')
        .notEmpty().withMessage('Description is required'),
];

/**
 * Middleware to handle validation results.
 */
const validatePodcast = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

module.exports = { podcastValidation, validatePodcast };
