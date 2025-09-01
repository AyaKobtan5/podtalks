import React, { useEffect, useState } from "react";
import {
  fetchPodcastsFromSpotify,
  fetchCategoriesFromSpotify,
  fetchPodcastsByGenre,
} from "../services/spotifyService"; // Import Spotify API service functions.
import { useNavigate } from "react-router-dom"; // Use navigate function for routing.
import SearchBar from "../components/SearchBar"; // Import SearchBar component for searching functionality.
import "../styles/home.css"; // Import CSS for styling the Home component.

/**
 * Home component that serves as the landing page where users can discover podcasts by genre
 * or explore trending podcasts. Utilizes Spotify API services to fetch data.
 */
const Home = () => {
  const [podcasts, setPodcasts] = useState([]); // State for storing podcasts.
  const [categories, setCategories] = useState([]); // State for storing categories (genres).
  const [loading, setLoading] = useState(true); // State to handle loading status.
  const [error, setError] = useState(null); // State to handle any errors.
  const [selectedGenre, setSelectedGenre] = useState(null); // State to track the selected genre filter.
  const navigate = useNavigate(); // Hook for navigation.

  // Fetches podcasts and categories from Spotify on component mount.
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true); // Show loading indicator.
        // Perform parallel fetching of podcasts and categories and destructure their responses.
        const [podcastsData, categoriesData] = await Promise.all([
          fetchPodcastsFromSpotify(),
          fetchCategoriesFromSpotify(),
        ]);
        setPodcasts(
          podcastsData.map((podcast) => ({
            id: podcast.podcast_id,
            name: podcast.title,
            cover_image: podcast.cover_image || "/images/placeholder-image.jpg", // Fallback image if none provided.
          }))
        );
        setCategories(
          categoriesData.map((category) => ({
            id: category.id,
            name: category.name,
          }))
        );
      } catch (err) {
        setError("Failed to load data: " + err.message); // Handle any errors during fetch.
      } finally {
        setLoading(false); // Hide loading indicator.
      }
    };

    fetchData();
  }, []);

  // Handles clicking on a genre card.
  const handleGenreClick = async (genreId) => {
    try {
      setLoading(true);
      setSelectedGenre(genreId);
      const filteredPodcasts = await fetchPodcastsByGenre(genreId);
      setPodcasts(
        filteredPodcasts.map((podcast) => ({
          id: podcast.podcast_id,
          name: podcast.title,
          cover_image: podcast.cover_image || "/images/placeholder-image.jpg",
        }))
      );
    } catch (err) {
      setError("Failed to load podcasts for the selected genre."); // Handle errors in fetching by genre.
    } finally {
      setLoading(false);
    }
  };

  // Resets any applied filters and shows all podcasts.
  const resetFilters = async () => {
    try {
      setLoading(true);
      setSelectedGenre(null); // Remove genre selection.
      const allPodcasts = await fetchPodcastsFromSpotify();
      setPodcasts(
        allPodcasts.map((podcast) => ({
          id: podcast.podcast_id,
          name: podcast.title,
          cover_image: podcast.cover_image || "/images/placeholder-image.jpg",
        }))
      );
    } catch (err) {
      setError("Failed to reset podcasts."); // Handle errors in reset operation.
    } finally {
      setLoading(false);
    }
  };

  // Navigates to the detailed podcast page when a podcast card is clicked.
  const handlePodcastClick = (podcastId) => {
    navigate(`/podcast/${podcastId}`); // Redirect to the podcast detail page.
  };

  return (
    <div className="home-container">
      <div className="discover-section">
        <h1>Discover</h1>
        <SearchBar searchTerm="" setSearchTerm={() => {}} /> // Render the SearchBar component.
      </div>

      {loading && <p className="loading-message">Loading...</p>} // Display loading message when data is being fetched.
      {error && <p className="error-message">{error}</p>} // Display error message if any errors occurred.

      <div className="section genres-section">
        <h2>Genres</h2>
        <div className="scrollable-list">
          {categories.map((category) => (
            <div
              key={category.id}
              className={`genre-card ${selectedGenre === category.id ? "active" : ""}`} // Highlight active genre.
              onClick={() => handleGenreClick(category.id)}
            >
              <p>{category.name}</p>
            </div>
          ))}
          <button onClick={resetFilters} className="reset-button">
            Reset
          </button>
        </div>
      </div>

      <div className="section trending-section">
        <h2>{selectedGenre ? "Filtered Podcasts" : "Trending Topics"}</h2>
        <div className="scrollable-list">
          {podcasts.map((podcast) => (
            <div
              key={podcast.id}
              className="podcast-card"
              onClick={() => handlePodcastClick(podcast.id)}
            >
              <img src={podcast.cover_image} alt={podcast.name} />
              <h3>{podcast.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
