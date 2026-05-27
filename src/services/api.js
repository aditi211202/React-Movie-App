

import axios from "axios";

const API_KEY = process.env.REACT_APP_API_KEY;
const API_URL = process.env.REACT_APP_API_URL;

const API = axios.create({
    baseURL: API_URL,
});

export const getMovieVideos = (id) =>
    API.get(`/movie/${id}/videos?api_key=${API_KEY}`);

// most trending in ui 
export const getTrending = (page = 1) =>
    API.get(`/trending/movie/day?api_key=${API_KEY}&page=${page}`);

// search -movie 
export const searchMovies = (query) =>
    API.get(`/search/movie?api_key=${API_KEY}&query=${query}`);

// movie-details api
export const getMovieDetails = (id) =>
    API.get(`/movie/${id}?api_key=${API_KEY}`);


// same movie-row  api
export const getSimilarMovies = (id) =>
    API.get(`/movie/${id}/similar?api_key=${API_KEY}`);