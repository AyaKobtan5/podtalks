import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import authenService from "../services/authenService"; // AuthService handles registration
import { toast } from "react-toastify"; // Used for displaying notifications
import "../styles/signup.css"; // Importing styles specific to the SignUp component

/**
 * SignUp component allows users to create an account.
 */
const SignUp = () => {
    // State to manage form data
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: ""
    });
    const [loading, setLoading] = useState(false); // Manage loading state during API call
    const navigate = useNavigate(); // Used to navigate between routes

    /**
     * Updates the state with the latest input values.
     * @param {Event} e - The input change event.
     */
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    /**
     * Handles the form submission to register a new user.
     * @param {Event} e - The form submission event.
     */
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        if (formData.password !== formData.confirmPassword) {
            toast.error("Passwords do not match!"); // Notify user if passwords do not match
            setLoading(false);
            return;
        }
        try {
            const response = await authenService.register({
                username: formData.username,
                email: formData.email,
                password: formData.password,
            });
            toast.success("Account created successfully!"); // Notify user of successful account creation
            navigate("/login"); // Redirect user to the login page after successful registration
        } catch (error) {
            const serverError = error?.response?.data?.message || error.message;
            toast.error(serverError); // Display error message from server or generic error
        } finally {
            setLoading(false); // Reset loading state
        }
    };

    return (
        <div >
            <img
                alt="Sign up"
                height="300"
                src="/images/signupPic.jpg"
                width="300"
            />
            <div className="title">Sign Up</div>
            <div className="subtitle">
                Create your account to start listening to podcasts.
            </div>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="username">Full Name</label>
                    <input
                        type="text"
                        className="form-control"
                        id="username"
                        name="username"
                        value={formData.username}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter your full name"
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="Enter your email"
                        pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
                        title="Please enter a valid email address"
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        className="form-control"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        required
                        placeholder="Create a password"
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="confirmPassword">Confirm Password</label>
                    <input
                        type="password"
                        className="form-control"
                        id="confirmPassword"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        required
                        placeholder="Confirm your password"
                    />
                </div>
                <button
                    type="submit"
                    className="button"
                    disabled={loading || !formData.username || !formData.email || !formData.password || !formData.confirmPassword}
                >
                    {loading ? "Signing up..." : "Sign Up"} {/* Dynamic button text based on loading state */}
                </button>
            </form>
            <a className="link" href="/login">
                Already have an account? Log In
            </a>
        </div>
    );
};

export default SignUp;
