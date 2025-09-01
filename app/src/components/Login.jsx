import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import authenService from "../services/authenService"; // Importing the authentication service for handling login
import { toast } from "react-toastify"; // Importing toastify to display notifications for user actions
import "../styles/login.css"; // Importing CSS for styling the login component

/**
 * Login component for handling user authentication.
 * @param {function} setIsLoggedIn - Function to update login status in parent component.
 */
const Login = ({ setIsLoggedIn }) => {
    const [credentials, setCredentials] = useState({ email: '', password: '' }); // State to store user credentials
    const [loading, setLoading] = useState(false); // State to indicate if the login request is being processed
    const navigate = useNavigate(); // Hook to programmatically navigate between routes

    /**
     * Updates credentials state based on user input.
     * @param {Event} e - Event triggered by input changes.
     */
    const handleInputChange = (e) => {
        const { name, value } = e.target; // Destructure name and value from event target
        setCredentials({ ...credentials, [name]: value }); // Update the credentials state
    };

    /**
     * Handles form submission to log the user in.
     * @param {Event} e - Form submission event.
     */
    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent default form submission behavior
        setLoading(true); // Indicate loading state begins
        try {
            const response = await authenService.login(credentials); // Call login service with user credentials
            if (response.token) { // Check if login was successful and token is present
                localStorage.setItem('token', response.token); // Store the token in local storage
                setIsLoggedIn(true); // Update app state to indicate the user is logged in
                navigate('/home', { replace: true }); // Navigate to the home route
            } else {
                toast.error("Login failed, please try again."); // Notify user if login failed
            }
        } catch (error) {
            toast.error("Failed to login, check your credentials"); // Notify user if there was a problem during login
        } finally {
            setLoading(false); // Reset loading state after login attempt
        }
    };

    return (
        <div>
            <img
                alt="Microphone with various podcast icons around it"
                height="300"
                src="/images/Screenshot 2024-11-03 at 5.33.13 PM.png"
                width="300"
            />
            <div className="title">Podcast</div>
            <div className="subtitle">
                Listen to Your Favourite Podcasts Anywhere, Anytime.
            </div>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={credentials.email}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter your email"
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        className="form-control"
                        id="password"
                        name="password"
                        value={credentials.password}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter your password"
                    />
                </div>
                <button type="submit" className="button" disabled={loading}>
                    {loading ? 'Logging in...' : 'Log In'} {/* Conditional rendering based on loading state */}
                </button>
            </form>
            <a className="link" href="/signup">Sign Up</a> {/* Link for users to navigate to the sign-up page */}
        </div>
    );
};

export default Login;
