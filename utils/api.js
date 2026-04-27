const axios = require('axios');
const auth = require('./auth');

const BACKEND_URL = process.env.BACKEND_URL || 'https://demographic-intelligent-service.vercel.app';

const api = axios.create({
  baseURL: BACKEND_URL,
  headers: {
    'X-API-Version': '1',
  },
});

// Request interceptor to add token
api.interceptors.request.use((config) => {
  const credentials = auth.getCredentials();
  if (credentials && credentials.access_token) {
    config.headers.Authorization = `Bearer ${credentials.access_token}`;
  }
  return config;
});

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response && error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const credentials = auth.getCredentials();

      if (credentials && credentials.refresh_token) {
        try {
          const res = await axios.post(`${BACKEND_URL}/auth/token/refresh`, {
            refresh_token: credentials.refresh_token,
          });

          const newTokens = res.data.data;
          auth.saveCredentials(newTokens);
          
          originalRequest.headers.Authorization = `Bearer ${newTokens.access_token}`;
          return api(originalRequest);
        } catch (refreshError) {
          auth.clearCredentials();
          console.error('\nSession expired. Please run `insighta login` again.');
          process.exit(1);
        }
      } else {
        console.error('\nNot authenticated. Please run `insighta login`.');
        process.exit(1);
      }
    }
    return Promise.reject(error);
  }
);

module.exports = api;
