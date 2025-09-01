import React, { useEffect } from 'react';
import PropTypes from 'prop-types';

/**
 * Functional component to display notifications with different styles based on the type.
 * It supports auto-closing functionality.
 * 
 * @param {Object} props - Component props.
 * @param {string} props.message - The message to be displayed in the notification.
 * @param {string} props.type - Type of the notification which determines its style (success, error, info, warning).
 * @param {Function} props.onClose - Function to call when the notification is closed manually or automatically.
 * @param {boolean} [props.autoClose=true] - Whether the notification should close automatically.
 * @param {number} [props.autoCloseDuration=5000] - Duration in milliseconds before the notification closes automatically.
 */
const Notification = ({ message, type, onClose, autoClose = true, autoCloseDuration = 5000 }) => {
    // If there is no message, do not render anything
    if (!message) return null;

    /**
     * Determines the style of the notification based on the type.
     * @returns {Object} Style object for the notification.
     */
    const getNotificationStyle = () => {
        switch (type) {
            case 'success':
                return { backgroundColor: '#d4edda', color: '#155724' };
            case 'error':
                return { backgroundColor: '#f8d7da', color: '#721c24' };
            case 'info':
                return { backgroundColor: '#cce5ff', color: '#004085' };
            case 'warning':
                return { backgroundColor: '#fff3cd', color: '#856404' };
            default:
                return {};
        }
    };

    // Effect hook to handle auto-close functionality
    useEffect(() => {
        if (autoClose) {
            const timer = setTimeout(() => onClose(), autoCloseDuration); // Set a timer for auto-close
            return () => clearTimeout(timer); // Cleanup function to clear the timer when the component unmounts or updates
        }
    }, [autoClose, autoCloseDuration, onClose]); // Depend on autoClose, autoCloseDuration, and onClose to reset the timer if any of these change

    return (
        <div
            style={{
                ...getNotificationStyle(),
                padding: '10px',
                borderRadius: '5px',
                margin: '10px 0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}
            role="alert"
            aria-live="assertive" // Accessibility attribute to set the priority of the notification for screen readers
        >
            <span>{message}</span>
            <button
                onClick={onClose}
                style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'inherit',
                    fontSize: '16px',
                    cursor: 'pointer',
                    marginLeft: '10px'
                }}
                aria-label="Close notification" // Accessibility label for close button
            >
                &times;
            </button>
        </div>
    );
};

// PropType validation for the component props
Notification.propTypes = {
    message: PropTypes.string.isRequired,
    type: PropTypes.oneOf(['success', 'error', 'info', 'warning']).isRequired,
    onClose: PropTypes.func.isRequired,
    autoClose: PropTypes.bool,
    autoCloseDuration: PropTypes.number
};

export default Notification;
