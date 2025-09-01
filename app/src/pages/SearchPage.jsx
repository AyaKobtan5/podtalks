// pages/SearchPage.jsx
import React, { useState } from "react";
import { searchPodcastsFromSpotify } from "../services/spotifyService";
import SearchBar from "../components/SearchBar";
import "../styles/searchPage.css"; //styles for the search page

const SearchPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async () => {
    if (!searchTerm) {
      setResults([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const podcasts = await searchPodcastsFromSpotify(searchTerm);
      setResults(podcasts);
    } catch (err) {
      setError("Failed to fetch search results.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-page-container">
      <h1 className="text-center">Search Podcasts</h1>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <button onClick={handleSearch} className="search-button">Search</button>
      {loading && <p className="text-center">Loading...</p>}
      {error && <p className="text-center text-danger">{error}</p>}
      <div className="results-container">
        {results.length > 0 ? (
          results.map((podcast) => (
            <div key={podcast.id} className="result-card">
              <img src={podcast.image} alt={podcast.name} />
              <div>
                <h3>{podcast.name}</h3>
                <p>{podcast.description}</p>
              </div>
            </div>
          ))
        ) : (
          !loading && <p className="text-center">No results found.</p>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
