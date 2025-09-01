import React, { useEffect, useState } from "react";
import PodcastService from "../services/podcastsService";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import "../styles/podcastDetail.css";

const PodcastForm = () => {
  const [title, setTitle] = useState(""); // State for the podcast title
  const [description, setDescription] = useState(""); // State for the podcast description
  const [coverImage, setCoverImage] = useState(""); // State for the podcast cover image URL
  const [videoFile, setVideoFile] = useState(null); // State for the uploaded video file
  const [loading, setLoading] = useState(false); // Loading state indicator
  const navigate = useNavigate(); // Navigation hook
  const { id } = useParams(); // Extract the podcast ID from the URL

  // Fetch podcast details if editing an existing podcast
  useEffect(() => {
    if (id) {
      loadPodcast(id);
    }
  }, [id]);

  const loadPodcast = async (id) => {
    try {
      const response = await PodcastService.getById(id);
      setTitle(response.title);
      setDescription(response.description);
      setCoverImage(response.cover_image || "");
    } catch (error) {
      toast.error("Failed to load podcast details");
    }
  };

  const handleVideoChange = (event) => {
    setVideoFile(event.target.files[0]);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const podcastData = { title, description, cover_image: coverImage };
      if (id) {
        // Update the existing podcast
        await PodcastService.update(id, podcastData);
        toast.success("Podcast updated successfully");
      } else {
        // Create a new podcast with FormData
        const formData = new FormData();
        formData.append("title", title);
        formData.append("description", description);
        formData.append("cover_image", coverImage);
        formData.append("videoFile", videoFile);
        await PodcastService.create(formData);
        toast.success("Podcast created successfully");
      }
      navigate("/podcasts");
    } catch (error) {
      const errorMessage = error?.response?.data?.message || "Error saving podcast";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="podcast-detail-background">
    <div className="podcast-detail-container">
      <h2>{id ? "Edit Podcast" : "Add Podcast"}</h2>
      <form onSubmit={handleSubmit}>
        {/* Title input */}
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter podcast title"
            required
          />
        </div>
        {/* Description input */}
        <div className="form-group">
          <label>Description</label>
          <textarea
            className="form-control"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter podcast description"
            required
          />
        </div>
        {/* Cover image input */}
        <div className="form-group">
          <label>Cover Image URL</label>
          <input
            type="text"
            className="form-control"
            value={coverImage}
            onChange={(e) => setCoverImage(e.target.value)}
            placeholder="Enter cover image URL"
          />
        </div>
        {/* Video file input */}
        <div className="form-group">
          <label>Video File</label>
          <input
            type="file"
            className="form-control"
            accept="video/*"
            onChange={handleVideoChange}
          />
        </div>
        {/* Submit button */}
        <div className="text-center">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Saving..." : id ? "Update Podcast" : "Create Podcast"}
          </button>
        </div>
      </form>
    </div>
  </div>
  );
};

export default PodcastForm;
