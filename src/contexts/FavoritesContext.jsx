import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useUser } from './UserContext';
import { getFavoriteHotelIds, toggleFavoriteHotel } from '../services/favoriteService';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const { user } = useUser();
  const [favorites, setFavorites] = useState([]);

  const userKey = user?.id ? String(user.id) : user?.email ? String(user.email) : null;

  useEffect(() => {
    if (!userKey) {
      setFavorites([]);
      return;
    }
    setFavorites(getFavoriteHotelIds(userKey));
  }, [userKey]);

  const toggleFavorite = (hotelId) => {
    if (!userKey) return false;
    const result = toggleFavoriteHotel(hotelId, userKey);
    setFavorites(result.ids);
    return result.added;
  };

  const value = useMemo(
    () => ({
      favorites,
      isFavorite: (hotelId) => favorites.includes(hotelId),
      toggleFavorite,
    }),
    [favorites]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider');
  }
  return context;
}
