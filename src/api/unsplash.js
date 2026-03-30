import axios from 'axios';

const ACCESS_KEY = import.meta.env.VITE_ACCESS_KEY;
const BASE_URL = 'https://api.unsplash.com';

const unsplashApi = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Client-ID ${ACCESS_KEY}`,
  },
});

export const getPhotos = async (page = 1) => {
  const response = await unsplashApi.get('/photos', {
    params: { page, per_page: 20, order_by: 'latest' },
  });
  return response.data;
};

export const searchPhotos = async (query, page = 1) => {
  const response = await unsplashApi.get('/search/photos', {
    params: { query, page, per_page: 20 },
  });
  return response.data.results;
};

export default unsplashApi;
