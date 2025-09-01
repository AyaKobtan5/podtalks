import React, { useState, useEffect } from 'react';
import playlistService from '../services/playlistService'; // Importing service to interact with playlists

/**
 * Component to manage and display playlists for a specific user.
 * @param {Object} props - Component properties.
 * @param {number} props.userId - The ID of the user whose playlists are to be managed.
 */
const PlaylistManager = ({ userId }) => {
  const [playlists, setPlaylists] = useState([]); // State to hold the playlists

  // Effect hook to fetch playlists when component mounts or userId changes
  useEffect(() => {
    const fetchPlaylists = async () => {
      const response = await playlistService.getUserPlaylists(userId); // Fetch playlists using the service
      setPlaylists(response.data); // Update the state with fetched playlists
    };
    fetchPlaylists();
  }, [userId]); // Depend on userId to re-fetch when it changes
  
  return (
    <div>
      {/* Placeholder for UI elements that allow managing playlists */}
      {/* Further implementation will include list of playlists, options to add or remove podcasts, etc. */}
    </div>
  );
};

export default PlaylistManager;
