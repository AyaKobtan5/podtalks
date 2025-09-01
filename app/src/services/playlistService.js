import axios from 'axios';

const API_URL = '/api/playlists';

// Functions for handling playlists
const createPlaylist = (data) => axios.post(`${API_URL}/`, data);
const getUserPlaylists = (userId) => axios.get(`${API_URL}/${userId}`);
const addPodcastToPlaylist = (data) => axios.post(`${API_URL}/addPodcast`, data);
const removePodcastFromPlaylist = (data) => axios.delete(`${API_URL}/removePodcast`, { data });
const deletePlaylist = (playlistId) => axios.delete(`${API_URL}/${playlistId}`);

export default {
  createPlaylist,
  getUserPlaylists,
  addPodcastToPlaylist,
  removePodcastFromPlaylist,
  deletePlaylist
};
