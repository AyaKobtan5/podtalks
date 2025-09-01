import React, { useEffect, useState } from "react";
import EpisodesService from "../services/EpisodesService"; // Importing EpisodesService for API calls
import "../styles/episodeStyle.css"; // Importing stylesheet for episode forms
import { useNavigate, useParams } from "react-router-dom"; // Hook imports from react-router-dom for navigation and URL parameters
import { toast } from "react-toastify"; // Import toast for displaying alerts

const EpisodeForm = () => {
    // State hooks to store the title, description, and audio URL of the episode
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [audioUrl, setAudioUrl] = useState("");
    const [loading, setLoading] = useState(false); // State hook to handle loading state
    const navigate = useNavigate(); // Hook for programmatic navigation
    const { id } = useParams(); // Hook to retrieve URL parameters

    // Effect hook to load episode details when an ID is provided in the URL parameters
    useEffect(() => {
        if (id) {
            loadEpisode(id); // Load episode details if an ID exists
        }
    }, [id]); // Depend on id so that it runs whenever the id changes

    const loadEpisode = async (id) => {
        try {
            const response = await EpisodesService.getById(id); // API call to fetch episode by ID
            setTitle(response.data.title); // Set episode title from response data
            setDescription(response.data.description); // Set episode description from response data
            setAudioUrl(response.data.audio_url || ""); // Set audio URL or default to empty string if undefined
        } catch (error) {
            toast.error("Failed to load episode"); // Show error toast if loading fails
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault(); // Prevent default form submission behavior
        setLoading(true); // Set loading to true during API operation
        try {
            const episodeData = { 
                title, 
                description, 
                audio_url: audioUrl, // Include the audio URL in the submission
                podcast_id: id || null, // Link episode to a podcast using ID
            }; 
            if (id) {
                await EpisodesService.update(id, episodeData); // Call update service if ID exists
                toast.success("Episode updated successfully"); // Success toast
            } else {
                await EpisodesService.create(episodeData); // Call create service if no ID
                toast.success("Episode created successfully"); // Success toast
            }
            navigate(`/podcast/${id || episodeData.podcast_id}`); // Navigate to the podcast detail page
        } catch (error) {
            toast.error("Error saving episode"); // Show error toast if operation fails
        } finally {
            setLoading(false); // Set loading to false after operation
        }
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">{id ? "Edit Episode" : "Add Episode"}</h2> // Display title based on the presence of an ID
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Title</label>
                    <input
                        type="text"
                        className="form-control"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Description</label>
                    <textarea
                        className="form-control"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Audio URL</label>
                    <input
                        type="text"
                        className="form-control"
                        value={audioUrl}
                        onChange={(e) => setAudioUrl(e.target.value)}
                    />
                </div>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? "Saving..." : id ? "Update Episode" : "Create Episode"} // Button text based on loading state and ID presence
                </button>
            </form>
        </div>
    );
};

export default EpisodeForm;
