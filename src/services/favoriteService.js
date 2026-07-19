const STORAGE_ROOT = 'favorites';

const getStorageKey = (userId) => {
  const key = userId ? String(userId).trim() : 'anonymous';
  return `${STORAGE_ROOT}:${key}`;
};

const readFavorites = (userId) => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(getStorageKey(userId));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
};

const writeFavorites = (favorites, userId) => {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(getStorageKey(userId), JSON.stringify(favorites));
};

export const getFavoriteHotelIds = (userId) => readFavorites(userId);

export const isFavoriteHotel = (hotelId, userId) => getFavoriteHotelIds(userId).includes(hotelId);

export const addFavoriteHotel = (hotelId, userId) => {
  const ids = new Set(getFavoriteHotelIds(userId));
  ids.add(hotelId);
  const updated = [...ids];
  writeFavorites(updated, userId);
  return updated;
};

export const removeFavoriteHotel = (hotelId, userId) => {
  const updated = getFavoriteHotelIds(userId).filter((id) => id !== hotelId);
  writeFavorites(updated, userId);
  return updated;
};

export const toggleFavoriteHotel = (hotelId, userId) => {
  const current = getFavoriteHotelIds(userId);
  const isFavorite = current.includes(hotelId);
  const updated = isFavorite ? current.filter((id) => id !== hotelId) : [...current, hotelId];
  writeFavorites(updated, userId);
  return { ids: updated, added: !isFavorite };
};

// TODO: Replace localStorage persistence with backend API calls when the reviews/favorites service is available.
