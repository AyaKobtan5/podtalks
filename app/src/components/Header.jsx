import React from "react";
import { Link } from "react-router-dom"; // Import Link from react-router-dom for navigation.
import "../styles/Header.css"; // Importing CSS for Header styling.

const Header = ({ isLoggedIn, onLogout }) => {
    // Function to handle user logout.
    const handleLogout = () => {
        // Confirmation dialog to ensure the user intends to log out.
        if (window.confirm("Are you sure you want to log out?")) {
            onLogout(); // Execute the logout function provided via props.
            localStorage.removeItem("spotify_access_token"); // Clear stored Spotify access token.
        }
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-light">
            {/* Brand logo or name linked to home. */}
            <Link className="navbar-brand" to="/">
                PodTalks
            </Link>

            {/* Toggler for mobile navigation menu. */}
            <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarNav"
                aria-controls="navbarNav"
                aria-expanded="false"
                aria-label="Toggle navigation"
            >
                <span className="navbar-toggler-icon"></span>
            </button>

            {/* Navigation links, conditionally rendered based on login state. */}
            <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav ml-auto"> {/* Navigation links aligned to the right. */}
                    <li className="nav-item">
                        <Link className="nav-link" to="/podcasts">
                            Podcasts
                        </Link>
                    </li>

                    {/* Render links based on whether the user is logged in or not. */}
                    {isLoggedIn ? (
                        <>
                            <li className="nav-item">
                                <Link className="nav-link" to="/profile">
                                    Profile
                                </Link>
                            </li>
                            <li className="nav-item">
                                <button
                                    className="btn btn-link nav-link"
                                    onClick={handleLogout}
                                    aria-label="Logout" // ARIA label for accessibility.
                                >
                                    Logout
                                </button>
                            </li>
                        </>
                    ) : (
                        <li className="nav-item">
                            <Link className="nav-link" to="/login">
                                Login
                            </Link>
                        </li>
                    )}
                </ul>
            </div>
        </nav>
    );
};

export default Header;