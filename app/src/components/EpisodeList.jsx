import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom"; // Import hooks from react-router-dom for navigation and URL parameters.
import EpisodesService from "../services/EpisodesService"; // Import the service for fetching episodes.
import { toast } from "react-toastify"; // Import toast for displaying notifications.
import "../styles/episodeStyle.css"; // Importing styles specifically for episodes.

const EpisodeList = ({ searchTerm }) => {
    const [episodes, setEpisodes] = useState([]); // State for storing episodes.
    const { podcastId } = useParams(); // Retrieve podcast ID from URL parameters.
    const [currentAudio, setCurrentAudio] = useState(null); // State to keep track of the current playing audio object.

    // Effect hook to load episodes whenever the podcast ID changes.
    useEffect(() => {
        loadEpisodes();
    }, [podcastId]);

    const loadEpisodes = async () => {
        try {
            // Fetch episodes by podcast ID and set the episodes state.
            const response = await EpisodesService.getByPodcastId(podcastId);
            setEpisodes(
                response.data.map((episode) => ({
                    id: episode.episode_id, 
                    title: episode.title,
                    description: episode.description,
                    audioUrl: episode.audio_url, 
                }))
            );
        } catch (error) {
            toast.error("Failed to load episodes"); // Display an error toast if the fetch fails.
        }
    };

    // Filter episodes based on the search term entered.
    const filteredEpisodes = episodes.filter((episode) =>
        episode.title.toLowerCase().includes(searchTerm?.toLowerCase() || "") ||
        episode.description.toLowerCase().includes(searchTerm?.toLowerCase() || "")
    );

    // Function to handle audio play for selected episode.
    const handlePlayAudio = (audioUrl) => {
        if (currentAudio) {
            currentAudio.pause(); // Pause the currently playing audio.
        }

        if (audioUrl) {
            const audio = new Audio(audioUrl);
            setCurrentAudio(audio); // Set the current audio and play it.
            audio.play();
        } else {
            toast.warning("Audio URL not available for this episode."); // Notify if the audio URL is missing.
        }
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">Episodes</h2>
            <Link to={`/episodeForm/${podcastId}`} className="btn btn-primary mb-3">
                Add Episode
            </Link>
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredEpisodes.length > 0 ? (
                        filteredEpisodes.map((episode) => (
                            <tr key={episode.id}>
                                <td>{episode.id}</td>
                                <td>{episode.title}</td>
                                <td>{episode.description}</td>
                                <td>
                                    <button
                                        className="btn btn-primary me-2"
                                        onClick={() => handlePlayAudio(episode.audioUrl)}
                                    >
                                        Play
                                    </button>
                                    <Link to={`/episode/${episode.id}`} className="btn btn-info me-2">
                                        View
                                    </Link>
                                    <Link to={`/episodeForm/${episode.id}`} className="btn btn-warning">
                                        Edit
                                    </Link>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="4" className="text-center">
                                No episodes found
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default EpisodeList;
