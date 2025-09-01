import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PodcastService from "../services/podcastsService"; // Importing the service that handles API calls.
import { toast } from "react-toastify"; // Importing toast for displaying notifications.
import WebSocketComponent from "./WebSocketComponent"; // Component that handles WebSocket connections.
import "../styles/prodcastlist.css"; // Stylesheet for podcast list view.

const PodcastList = ({ searchTerm }) => {
    const [podcasts, setPodcasts] = useState([]); // State to hold the list of podcasts.
    const [loading, setLoading] = useState(true); // State to track the loading status of the data request.

    // Hook that triggers fetching podcasts from the server when the component mounts.
    useEffect(() => {
        loadPodcasts();
    }, []);

    // Function to fetch all podcasts using the PodcastService and update state accordingly.
    const loadPodcasts = async () => {
        try {
            const response = await PodcastService.getAll(); // API call to fetch all podcasts.
            console.log("podcast is: " + response);
            setPodcasts(response); // Update state with fetched podcasts.
        } catch (error) {
            toast.error("Failed to load podcasts"); // Show error message if the fetch fails.
        } finally {
            setLoading(false); // Ensure loading is set to false after the operation.
        }
    };

    // Display a loading message if podcasts are still being fetched.
    if (loading) {
        return <div>Loading podcasts...</div>;
    }

    // Function to filter podcasts based on search term input by the user.
    const filteredPodcasts = podcasts.filter(podcast => {
        if(searchTerm) {
            return podcast.title.toLowerCase().includes(searchTerm.toLowerCase())
        } else {
            return podcast.title.toLowerCase()
        }
    });

    return (
        <div>
            <h2>Podcasts</h2>
            <Link to="/podcastForm" className="btn btn-primary mb-3">Add New Podcast</Link> {/* Link to add a new podcast. */}
            <ul className="list-group">
                {filteredPodcasts.length === 0 ? (
                    <li className="list-group-item no-podcasts">No podcasts found</li> // Display message if no podcasts match the filter.
                ) : (
                    filteredPodcasts.map((podcast) => (
                        <li key={podcast.id} className="list-group-item d-flex justify-content-between align-items-center">
                            <Link to={`/podcasts/${podcast.podcast_id}`}>{podcast.title}</Link> {/* Link to view podcast details. */}
                            <Link to={`/podcastForm/${podcast.podcast_id}`} className="btn btn-warning btn-sm">Edit</Link> {/* Link to edit podcast details. */}
                        </li>
                    ))
                )}
            </ul>
            
            <WebSocketComponent /> {/* Component to demonstrate WebSocket usage (not shown in this snippet). */}
        </div>
    );
};

export default PodcastList;
