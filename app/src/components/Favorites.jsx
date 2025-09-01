import React, { useState, useEffect } from 'react';
import FavoritesService from '../services/FavoritesService'; // Import the service that handles API requests related to favorites.

const Favorites = ({ userId }) => {
    const [favorites, setFavorites] = useState([]); // State to store the list of favorite podcasts.

    useEffect(() => {
        // Function to fetch favorite podcasts from the server.
        const fetchFavorites = async () => {
            const favs = await FavoritesService.getFavorites(userId); // Fetch favorites for the given user ID.
            setFavorites(favs); // Update the state with the fetched favorites.
        };
        fetchFavorites(); // Call the function to fetch favorites when the component mounts or userId changes.
    }, [userId]); // Effect dependencies include userId to re-fetch when the userId changes.

    // Function to handle the removal of a favorite podcast.
    const handleRemoveFavorite = async (podcastId) => {
        await FavoritesService.removeFavorite(userId, podcastId); // Call the service to remove the favorite from the server.
        setFavorites(favorites.filter(fav => fav.podcast_id !== podcastId)); // Update the state to remove the podcast locally.
    };

    return (
        <div>
            <h2>My Favorites</h2>
            <ul>
                {favorites.map(fav => ( // Render a list of favorite podcasts.
                    <li key={fav.podcast_id}> // Use podcast_id as the key for each list item.
                        Podcast ID: {fav.podcast_id} // Display the podcast ID.
                        <button onClick={() => handleRemoveFavorite(fav.podcast_id)}>Remove</button> // Button to remove the favorite.
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Favorites;
