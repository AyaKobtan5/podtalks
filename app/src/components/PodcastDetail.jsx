import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { ClipLoader } from "react-spinners";
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Grid,
  Link as MuiLink,
} from "@mui/material";
import PodcastService from "../services/podcastsService"; // Service to fetch podcast data
import "../styles/podcastDetail.css";

const PodcastDetail = () => {
  const { id } = useParams(); // Extracting podcast ID from URL parameters
  const [podcast, setPodcast] = useState(null); // Podcast details state
  const [episodes, setEpisodes] = useState([]); // Episodes state
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state
  const [currentAudio, setCurrentAudio] = useState(null); // Audio playback state

  useEffect(() => {
    loadPodcast();
  }, [id]);

  const loadPodcast = async () => {
    setLoading(true);
    try {
      const response = await PodcastService.getById(id); // Fetch podcast details
      if (response) {
        setPodcast(response);
        setEpisodes(response.episodes || []);
      } else {
        throw new Error("Podcast not found");
      }
    } catch (err) {
      setError("Failed to load podcast details");
      toast.error(err.message || "Error fetching podcast details");
    } finally {
      setLoading(false);
    }
  };

  const handlePlay = (audioUrl) => {
    if (currentAudio) {
      currentAudio.pause(); // Pause the current audio
    }
    const audio = new Audio(audioUrl);
    audio.play(); // Play new audio
    setCurrentAudio(audio);
  };

  if (loading) {
    return (
      <div className="text-center">
        <ClipLoader size={50} color={"#007bff"} loading={loading} />
        <p>Loading podcast details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        {error}
      </div>
    );
  }

  if (!podcast) {
    return (
      <div className="text-center">
        <Typography variant="h6" color="error">
          Podcast not found!
        </Typography>
      </div>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* Podcast Details Card */}
      <Card sx={{ mb: 3 }}>
        <CardMedia
          component="img"
          height="300"
          image={podcast.cover_image || "/images/placeholder-image.jpg"}
          alt={podcast.title || "Podcast Cover"}
        />
        <CardContent>
          <Typography variant="h4" gutterBottom>
            {podcast.title}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {podcast.description}
          </Typography>
        </CardContent>
      </Card>

      {/* Video Player (if available) */}
      {podcast.videoFilePath && (
        <Box sx={{ mb: 3 }}>
          <video controls width="100%">
            <source src={`http://localhost:5001/${podcast.videoFilePath}`} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </Box>
      )}

      {/* Edit Button */}
      <Box sx={{ mb: 3 }}>
        <MuiLink component={Link} to={`/podcastForm/${podcast.podcast_id}`} underline="none">
          <Button variant="contained" color="warning">
            Edit Podcast
          </Button>
        </MuiLink>
      </Box>

      {/* Episodes Section */}
      <Box>
        <Typography variant="h5" gutterBottom>
          Episodes
        </Typography>
        {episodes.length > 0 ? (
          <Grid container spacing={2}>
            {episodes.map((episode) => (
              <Grid item xs={12} sm={6} md={4} key={episode.episode_id}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      {episode.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {episode.description}
                    </Typography>
                    <Button
                      variant="contained"
                      color="primary"
                      sx={{ mt: 2 }}
                      onClick={() => handlePlay(episode.audio_url)}
                    >
                      Play
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        ) : (
          <Typography variant="body1" color="text.secondary">
            No episodes available for this podcast.
          </Typography>
        )}
      </Box>
    </Box>
  );
};

export default PodcastDetail;
