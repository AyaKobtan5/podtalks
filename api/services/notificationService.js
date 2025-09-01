const db = require('../config/db'); // Import database configuration to establish database connections.
const Joi = require('joi'); // Import Joi for data validation.

// Define the schema for validating notification data.
const notificationSchema = Joi.object({
    userId: Joi.number().required(),
    message: Joi.string().required(),
    type: Joi.string().required(),
    relatedId: Joi.number().required(),
    relatedModel: Joi.string().valid('podcast', 'episode').required()
});

const notificationService = {
    /**
     * Creates a notification with specified details.
     * @param {Object} Contains userId, message, type, relatedId, and relatedModel.
     * @returns {Object} Returns the created notification's details including its ID.
     * @throws {Error} Throws an error if data validation fails or database operation fails.
     */
    createNotification: async ({ userId, message, type, relatedId, relatedModel }) => {
        // Validate notification data against the schema.
        const { error } = notificationSchema.validate({ userId, message, type, relatedId, relatedModel });
        if (error) throw new Error(`Validation failed: ${error.details[0].message}`);

        // SQL query to insert the new notification into the database.
        const query = `
            INSERT INTO notifications (user_id, message, type, related_id, related_model, is_read, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, 0, NOW(), NOW())
        `;
        const params = [userId, message, type, relatedId, relatedModel];

        try {
            const result = await db.query(query, params);
            return { notification_id: result.insertId, userId, message, type, relatedId, relatedModel };
        } catch (error) {
            throw new Error(`Error creating notification: ${error.message}`);
        }
    },

    /**
     * Retrieves all notifications for a specific user, sorted by creation date in descending order.
     * @param {number} userId - ID of the user whose notifications are to be fetched.
     * @returns {Array} An array of notifications.
     * @throws {Error} Throws an error if the database operation fails.
     */
    getNotificationsByUserId: async (userId) => {
        const query = `
            SELECT notification_id, message, type, related_id, related_model, is_read, created_at, updated_at
            FROM notifications
            WHERE user_id = ?
            ORDER BY created_at DESC
        `;
        try {
            const notifications = await db.query(query, [userId]);
            return notifications;
        } catch (error) {
            throw new Error(`Error fetching notifications: ${error.message}`);
        }
    },

    /**
     * Marks a specific notification as read based on its ID.
     * @param {number} notificationId - ID of the notification to be marked as read.
     * @returns {Object} An object indicating the ID of the notification marked as read.
     * @throws {Error} Throws an error if the notification is not found or the database operation fails.
     */
    markAsRead: async (notificationId) => {
        const query = `
            UPDATE notifications
            SET is_read = 1, updated_at = NOW()
            WHERE notification_id = ?
        `;
        try {
            const result = await db.query(query, [notificationId]);
            if (result.affectedRows === 0) throw new Error('Notification not found');
            return { notificationId, is_read: true };
        } catch (error) {
            throw new Error(`Error marking notification as read: ${error.message}`);
        }
    },

    /**
     * Deletes a notification based on its ID.
     * @param {number} notificationId - ID of the notification to be deleted.
     * @returns {Object} An object indicating the ID of the deleted notification.
     * @throws {Error} Throws an error if the notification is not found or the database operation fails.
     */
    deleteNotification: async (notificationId) => {
        const query = `DELETE FROM notifications WHERE notification_id = ?`;
        try {
            const result = await db.query(query, [notificationId]);
            if (result.affectedRows === 0) throw new Error('Notification not found');
            return { notificationId };
        } catch (error) {
            throw new Error(`Error deleting notification: ${error.message}`);
        }
    }
};

module.exports = notificationService;
