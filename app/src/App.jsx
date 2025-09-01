import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

// Import pages
import AboutUs from "./pages/AboutUs";
import Home from "./pages/Home";
import ContactUs from "./pages/ContactUs";
import TermsAndConditions from "./pages/TermsAndConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import SearchPage from "./pages/SearchPage";
import ProfilePage from "./pages/ProfilePage";
import PlaylistManager from "./components/PlaylistManager";

// Import components
import Login from "./components/Login";
import SignUp from "./components/SignUp";
import SearchBar from "./components/SearchBar";
import EpisodeList from "./components/EpisodeList";
import PodcastList from "./components/PodcastList";
import EpisodeForm from "./components/EpisodeForm";
import PodcastForm from "./components/PodcastForm";
import PodcastDetail from "./components/PodcastDetail";
import Footer from "./components/Footer"; 
import Header from "./components/Header"; 
import "./styles/App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userId, setUserId] = useState(null);
  const navigate = useNavigate(); // Hook for navigation

  useEffect(() => {
    console.log("Checking local storage for auth token");//console added
    const token = localStorage.getItem("token");
    const storedUserId = localStorage.getItem("userId");
    if (token && storedUserId) {
      console.log("User is logged in with token:", token);//added
      setIsLoggedIn(true);
      setUserId(storedUserId);
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setUserId(null);
    navigate("/login");
  };

  return (
    <div className="App">
      <Header isLoggedIn={isLoggedIn} onLogout={handleLogout} />
      <div className="container mt-3">
        <Routes>
          {isLoggedIn ? (
            <>
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/playlists" element={<PlaylistManager userId={userId} />} />
              <Route path="/episodes" element={<EpisodeList />} />
              <Route path="/podcasts" element={<PodcastList />} />
              <Route path="/podcasts/:id" element={<PodcastDetail />} />
              <Route path="/podcastForm" element={<PodcastForm />} />
              <Route path="/episodeForm" element={<EpisodeForm />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/home" element={<Home />} />
              <Route path="*" element={<Navigate replace to="/home" />} />
            </>
          ) : (
            <>
              <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} setUserId={setUserId} />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/aboutus" element={<AboutUs />} />
              <Route path="/contactus" element={<ContactUs />} />
              <Route path="/terms" element={<TermsAndConditions />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="*" element={<Navigate replace to="/login" />} />
            </>
          )}
        </Routes>
      </div>
      <Footer />
      <ToastContainer autoClose={2000} />
    </div>
  );
}

export default App;
