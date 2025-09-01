const Joi = require('joi'); // Validation library to define and enforce data schemas.
const notificationService = require('../services/notificationService'); // Service layer handling notification-related logic.

// Joi schema to validate the structure of notification data.
const notificationSchema = Joi.object({
    message: Joi.string().required(), // Notification message: required string.
    type: Joi.string().required(), // Notification type (e.g., info, error): required string.
    related_id: Joi.number().required(), // ID of the related resource: required number.
    related_model: Joi.string().required() // Model of the related resource: required string.
});

// Controller for handling notification-related operations.
const notificationController = {
    /**
     * Creates a new notification.
     * @param {object} req - The request object containing notification data in req.body.
     * @param {object} res - The response object used to return the created notification or an error message.
     */
    createNotification: async (req, res) => {
        // Validate the request body against the defined schema.
        const { error } = notificationSchema.validate(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message }); // Respond with validation error.

        const { message, type, related_id, related_model } = req.body; // Extract notification data from the request body.

        try {
            // Call the service to create a new notification for the logged-in user.
            const notification = await notificationService.createNotification(req.user.user_id, message, type, related_id, related_model);
            res.status(201).json({ message: 'Notification created successfully', notification }); // Respond with success message and notification data.
        } catch (error) {
            console.error('Error creating notification:', error); // Log the error for debugging.
            res.status(500).json({ message: 'Error creating notification', error: error.message }); // Respond with server error.
        }
    },

    /**
     * Retrieves all notifications for the logged-in user.
     * @param {object} req - The request object containing user information.
     * @param {object} res - The response object used to return notifications or an error message.
     */
    getNotifications: async (req, res) => {
        try {
            // Fetch notifications for the logged-in user from the service.
            const notifications = await notificationService.getNotificationsByUserId(req.user.user_id);
            res.status(200).json({ notifications }); // Respond with the list of notifications.
        } catch (error) {
            console.error('Error fetching notifications:', error); // Log the error for debugging.
            res.status(500).json({ message: 'Error fetching notifications', error: error.message }); // Respond with server error.
        }
    },

    /**
     * Marks a specific notification as read.
     * @param {object} req - The request object containing the notification ID in req.params.
     * @param {object} res - The response object used to confirm the update or return an error message.
     */
    markAsRead: async (req, res) => {
        const { notificationId } = req.params; // Extract the notification ID from the route parameters.

        try {
            // Mark the notification as read using the service.
            const updatedNotification = await notificationService.markAsRead(notificationId);
            res.status(200).json({ message: 'Notification marked as read', notification: updatedNotification }); // Respond with success message and updated notification.
        } catch (error) {
            console.error('Error marking notification as read:', error); // Log the error for debugging.
            res.status(500).json({ message: 'Error marking notification as read', error: error.message }); // Respond with server error.
        }
    },

    /**
     * Deletes a notification based on the provided ID.
     * @param {object} req - The request object containing the notification ID in req.params.
     * @param {object} res - The response object used to confirm the deletion or return an error message.
     */
    deleteNotification: async (req, res) => {
        const { notificationId } = req.params; // Extract the notification ID from the route parameters.

        try {
            // Delete the notification using the service.
            const deletedNotification = await notificationService.deleteNotification(notificationId);
            res.status(200).json({ message: 'Notification deleted successfully', notification: deletedNotification }); // Respond with success message.
        } catch (error) {
            console.error('Error deleting notification:', error); // Log the error for debugging.
            res.status(500).json({ message: 'Error deleting notification', error: error.message }); // Respond with server error.
        }
    }
};

module.exports = notificationController; // Export the notification controller for use in routing.
