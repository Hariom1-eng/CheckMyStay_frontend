import axios from "axios";

const RATING_API = "http://localhost:8083/ratings";

// Create dedicated axios instance for Rating Service with auth token
const ratingClient = axios.create({});

ratingClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  // config.headers["Content-Type"] = "application/json";
  return config;
});

ratingClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('Rating API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const createRating = async (formData) => {

    return ratingClient.post(
        `${RATING_API}/create`,
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        }
    );
};
export const getRatings = async () => {
  const response = await ratingClient.get(`${RATING_API}/all`);
  return response.data;
};

export const getRatingById = async (id) => {
  const response = await ratingClient.get(`${RATING_API}/${id}`);
  return response.data;
};

export const getRatingsByUserId = async (userId) => {
  const response = await ratingClient.get(`${RATING_API}/user/${userId}`);
  return response.data;
};