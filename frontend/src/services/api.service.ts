import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor — attach Firebase ID token
apiClient.interceptors.request.use(async (config) => {
  try {
    const { auth } = await import('./firebase');
    const user = auth.currentUser;
    if (user) {
      const token = await user.getIdToken();
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch {
    // proceed without token
  }
  return config;
});

// Response interceptor — normalize errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || error.message || 'An unexpected error occurred.';
    return Promise.reject(new Error(message));
  }
);

export const weatherService = {
  getWeather: async (lat: number, lon: number) => {
    const { data } = await apiClient.get(`/weather?lat=${lat}&lon=${lon}`);
    return data;
  },
};

export const scanService = {
  analyzeImage: async (imageBase64: string, cropType: string) => {
    const { data } = await apiClient.post('/analyze', { imageBase64, cropType });
    return data;
  },
  getRecommendation: async (disease: string, cropType: string) => {
    const { data } = await apiClient.post('/recommendation', { disease, cropType });
    return data;
  },
};

export const agrovetService = {
  getNearby: async (lat: number, lon: number, radius = 10) => {
    const { data } = await apiClient.get(`/agrovets?lat=${lat}&lon=${lon}&radius=${radius}`);
    return data;
  },
};
