import axios from 'axios';
import Cookies from 'js-cookie';

const BASE_URL = import.meta.env.VITE_REACT_APP_SCANS_BASE_URL;

const API = axios.create({
  baseURL: `${BASE_URL}`,
  timeout: 60000
});
API.interceptors.request.use(
  (config) => {
    try {
      const token = Cookies.get('Authorization');
      const lang = Cookies.get('lang');
      if (token) {
        config.headers['Authorization'] = token;
      }
      // config.headers['locale'] = 1;
    } catch (error) {
      console.error('Error setting headers:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

API.interceptors.response.use(
  (response) => response, // full response, status & headers preserved
  (error) => {
    const { response } = error;

    if (response?.status === 403 || response?.status === 401) {
      const Authorization = Cookies.get('Authorization');
      if (Authorization) {
        Cookies.remove('Authorization');
        Cookies.remove('Authorization', { domain: '.merisehat.pk' });
      }
      setTimeout(() => {
        // window.location.href = "/";
      }, 5000);
    }

    if (!response) {
      console.error("Network error:", error.message);
    }

    return Promise.reject(error);
  }
);


export default API;

