// pages/ProfilePage.jsx
import React from "react";
import UserProfile from "../components/UserProfile"; // Reuse UserProfile component
import "../styles/ProfilePage.css";

const ProfilePage = () => {
  return (
    <div className="profile-page-container">
      <h1 className="profile-page-title">User Profile</h1>
      <UserProfile /> {/* Embed the UserProfile component */}
    </div>
  );
};

export default ProfilePage;
