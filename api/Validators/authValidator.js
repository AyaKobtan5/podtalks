const { check, validationResult } = require('express-validator');

/**
 * Validation rules for user registration.
 * - Username must be between 3 and 20 characters.
 * - Password must be at least 6 characters long, 
 *   containing at least one uppercase letter, one number, and one special character.
 * - Email must be in a valid format.
 */
const registerValidation = [
    check('username')
        .isLength({ min: 3, max: 20 }).withMessage('Username must be between 3 and 20 characters long')
        .notEmpty().withMessage('Username is required'),
        check('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long')
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/)
        .withMessage('Password must contain at least one uppercase letter, one number, and one special character'),
    check('email')
        .isEmail().withMessage('Email is not valid')
        .notEmpty().withMessage('Email is required'),
];

/**
 * Validation rules for user login.
 * - Email and password are required.
 */
const loginValidation = [
    check('email')
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Email is not valid'),
    check('password')
        .notEmpty().withMessage('Password is required'),
];

/**
 * Middleware to handle validation results.
 */
const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

module.exports = { registerValidation, loginValidation, validate };
