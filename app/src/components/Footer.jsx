import React from "react";
import "../styles/Footer.css"; // Importing CSS for Footer styling.

const Footer = () => {
    return (
        <footer className="bg-light text-center text-lg-start">
            <div className="container p-3" role="contentinfo">
                <p>© 2023 PodTalks. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer; 