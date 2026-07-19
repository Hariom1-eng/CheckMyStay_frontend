import React from 'react';
import { Heart } from 'lucide-react';
import { useFavorites } from '../contexts/FavoritesContext';
import { useToast } from '../contexts/ToastContext';

export default function FavoriteButton({ hotelId }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { showToast } = useToast();
  const active = isFavorite(hotelId);

  const handleToggle = (event) => {
    event.preventDefault();
    event.stopPropagation();
    const added = toggleFavorite(hotelId);
    showToast(added ? 'Added to Favorites ❤️' : 'Removed from Favorites');
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`absolute right-3 top-3 rounded-xl border border-white/70 bg-white/90 p-2.5 text-slate-500 shadow-sm backdrop-blur-sm transition-all duration-300 ${
        active ? 'text-rose-500' : 'hover:text-rose-500'
      }`}
      aria-label={active ? 'Remove from favorites' : 'Add to favorites'}
    >
      <Heart className={`${active ? 'fill-rose-500 text-rose-500' : 'h-4 w-4'}`} />
    </button>
  );
}
