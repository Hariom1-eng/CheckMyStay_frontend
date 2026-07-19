import axios from 'axios';

// Local endpoint layout for direct communication
export const USER_BASE_URL = 'http://localhost:8081';
export const HOTEL_BASE_URL = 'http://localhost:8082';
export const RATING_BASE_URL = 'http://localhost:8083';

/**
 * Reusable configuration wrapper that dynamically accepts a JWT token from Auth0
 * and maps it as a standard Bearer header.
 * Consistently configures Content-Type as application/json.
 */
export const getRequestConfig = (token) => {
  const headers = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return { headers };
};

// Axios instances for advanced usage
export const userApiClient = axios.create({
  baseURL: USER_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const hotelApiClient = axios.create({
  baseURL: HOTEL_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const ratingApiClient = axios.create({
  baseURL: RATING_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});
