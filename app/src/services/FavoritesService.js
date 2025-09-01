import axios from 'axios';

const API_URL = '/api/favorites';

// Functions for handling favorite podcasts
const addFavorite = async (userId, podcastId) => {
    const response = await axios.post(API_URL, { userId, podcastId });
    return response.data;
};

const getFavorites = async (userId) => {
    const response = await axios.get(`${API_URL}/${userId}`);
    return response.data;
};

const removeFavorite = async (userId, podcastId) => {
    const response = await axios.delete(`${API_URL}/${userId}/${podcastId}`);
    return response.data;
};

export default {
    addFavorite,
    getFavorites,
    removeFavorite
};
