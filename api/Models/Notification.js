const db = require('../config/db');

const Notification = {
    // Create a new notification
    create: async (userId, message, type, relatedId, relatedModel) => {
        // General validation for related entity
        const validateEntityExists = async (model, id) => {
            const tables = {
                episode: 'episodes',
                podcast: 'podcasts' // Assuming podcasts can also be a related model
            };
            const table = tables[model];
            if (!table) throw new Error(`Invalid model type provided: ${model}`);

            const result = await db.query(`SELECT * FROM ${table} WHERE ${model}_id = ?`, [id]);
            if (result.length === 0) {
                throw new Error(`Related ${model} not found`);
            }
        };

        await validateEntityExists(relatedModel, relatedId);

        const query = `
            INSERT INTO notifications (user_id, message, type, related_id, related_model, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, NOW(), NOW())`;
        const params = [userId, message, type, relatedId, relatedModel];
        try {
            const result = await db.query(query, params);
            return { notification_id: result.insertId, userId, message, type, relatedId, relatedModel };
        } catch (error) {
            throw new Error(`Error creating notification: ${error.message}`);
        }
    },

    // Retrieve all notifications for a user
    findAll: async (userId) => {
        const query = `
            SELECT notification_id, message, type, related_id, related_model, is_read, created_at, updated_at
            FROM notifications
            WHERE user_id = ?
            ORDER BY created_at DESC`;
        const params = [userId];
        try {
            const notifications = await db.query(query, params);
            return notifications;
        } catch (error) {
            throw new Error(`Error fetching notifications: ${error.message}`);
        }
    },

    // Mark a notification as read
    markAsRead: async (notificationId) => {
        const query = `
            UPDATE notifications
            SET is_read = 1, updated_at = NOW()
            WHERE notification_id = ?`;
        try {
            const result = await db.query(query, [notificationId]);
            if (result.affectedRows === 0) throw new Error('Notification not found');
            return { notificationId, is_read: true };
        } catch (error) {
            throw new Error(`Error marking notification as read: ${error.message}`);
        }
    },

    // Delete a notification
    delete: async (notificationId) => {
        const query = `DELETE FROM notifications WHERE notification_id = ?`;
        try {
            const result = await db.query(query, [notificationId]);
            if (result.affectedRows === 0) throw new Error('Notification not found');
            return { notificationId };
        } catch (error) {
            throw new Error(`Error deleting notification: ${error.message}`);
        }
    },

    // Count unread notifications for a user
    countUnread: async (userId) => {
        const query = `
            SELECT COUNT(*) AS unread_count
            FROM notifications
            WHERE user_id = ? AND is_read = 0`;
        const params = [userId];
        try {
            const [result] = await db.query(query, params);
            return result.unread_count;
        } catch (error) {
            throw new Error(`Error counting unread notifications: ${error.message}`);
        }
    }
};

module.exports = Notification;
