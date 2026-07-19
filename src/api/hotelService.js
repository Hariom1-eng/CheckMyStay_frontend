import axios from "axios";

const HOTEL_API = "http://localhost:8082/hotels";

// Get hotels, using paginated query if supported, otherwise fall back to the full list endpoint.
export const getHotels = async (page = 0, size = 9) => {
  try {
    const response = await axios.get(HOTEL_API, {
      params: { page, size },
    });
    const data = response.data;
    if (Array.isArray(data) || Array.isArray(data.content)) {
      return data;
    }
  } catch (error) {
    console.warn('Paginated hotel endpoint failed, falling back to /hotels/all', error.message);
  }

  const fallback = await axios.get(`${HOTEL_API}/all`);
  return fallback.data;
};

export const getAllHotels = async () => {
  try {
    const response = await axios.get(`${HOTEL_API}/all`);
    const data = response.data;
    return Array.isArray(data) ? data : data.content || [];
  } catch (error) {
    console.warn('Failed to load all hotels, falling back to paginated /hotels', error.message);
    const response = await axios.get(HOTEL_API, { params: { page: 0, size: 1000 } });
    const data = response.data;
    return Array.isArray(data) ? data : data.content || [];
  }
};

// Get hotel by ID
export const getHotelById = async (id) => {
  const response = await axios.get(`${HOTEL_API}/${id}`);
  return response.data;
};


// AI Auto Fill Hotel Details
export const autoFillHotel = async (hotelName, city) => {

  const response = await axios.post(
    `${HOTEL_API}/auto-fill`,
    {
      hotelName,
      city
    }
  );

  return response.data;

};


// Search hotels
export const searchHotels = async (query, page = 0, size = 9) => {

  const response = await axios.get(
    `${HOTEL_API}?page=${page}&size=${size}`
  );

  const hotels = Array.isArray(response.data) ? response.data : response.data.content || [];

  const normalizedQuery = query?.toLowerCase().trim() || "";

  if (!normalizedQuery) {
    return response.data;
  }

  const filteredHotels = hotels.filter((hotel) => {

    const name = hotel.name?.toLowerCase() || "";

    const location = `${hotel.address || hotel.city || ""}`.toLowerCase();

    const about = (
      hotel.description ||
      hotel.about ||
      ""
    ).toLowerCase();

    return (
      name.includes(normalizedQuery) ||
      location.includes(normalizedQuery) ||
      about.includes(normalizedQuery)
    );
  });

  return {
    ...response.data,
    content: filteredHotels,
  };
};