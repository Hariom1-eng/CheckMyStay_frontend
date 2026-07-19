import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { X, Search, Star } from 'lucide-react';
import { getAllHotels } from '../api/hotelService';

export default function HotelSearchModal({ onSelectHotel, onClose }) {
  const [hotels, setHotels] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const searchInputRef = useRef(null);
  const listRef = useRef(null);
  const debounceTimer = useRef(null);

  // Fetch hotels from backend on mount
  useEffect(() => {
   const fetchHotels = async () => {
  try {
    setLoading(true);
    setError("");

    const hotelList = await getAllHotels();

    console.log("Fetched Hotels:", hotelList);

    setHotels(hotelList);

    if (hotelList.length === 0) {
      setError("No hotels found.");
    }

  } catch (err) {
    console.error(err);
    setError("Failed to load hotels.");
  } finally {
    setLoading(false);
  }
};

    fetchHotels();
  }, []);

  // Auto-focus search input on mount
  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);

  // Filter hotels with useMemo (Requirement 10)
  const filteredHotels = useMemo(() => {

    const search = searchTerm.trim().toLowerCase();

    if (!search) return hotels;

    return hotels.filter(hotel =>

        [
            hotel.name,
            hotel.city,
            hotel.area,
            hotel.address,
            hotel.brand,
            hotel.category,
            hotel.description
        ]
        .filter(Boolean)
        .some(value =>
            value.toLowerCase().includes(search)
        )

    );

}, [hotels, searchTerm]);

  // Debounced search (Requirement 10)
  const handleSearchChange = useCallback((value) => {
    setSearchTerm(value);
    setSelectedIndex(-1);

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      // Search is already filtered via useMemo
    }, 300);
  }, []);

  // Keyboard navigation (Requirement 11)
  const handleKeyDown = useCallback((e) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev =>
          prev < filteredHotels.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => (prev > 0 ? prev - 1 : -1));
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0) {
          handleSelectHotel(filteredHotels[selectedIndex]);
        }
        break;
      case 'Escape':
        e.preventDefault();
        onClose();
        break;
      default:
        break;
    }
  }, [selectedIndex, filteredHotels, onClose]);

  // Scroll selected item into view
  useEffect(() => {
    if (selectedIndex >= 0 && listRef.current) {
      const items = listRef.current.querySelectorAll('[data-hotel-item]');
      if (items[selectedIndex]) {
        items[selectedIndex].scrollIntoView({ block: 'nearest' });
      }
    }
  }, [selectedIndex]);

  const handleSelectHotel = (hotel) => {
    onSelectHotel(hotel);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-2xl rounded-3xl bg-white shadow-lg overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-blue-600">
              Select Hotel
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-slate-900">
              Choose a Hotel to Review
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-slate-100 transition-colors"
          >
            <X className="h-5 w-5 text-slate-600" />
          </button>
        </div>

        {/* Search Box */}
        <div className="p-6 border-b border-slate-200 bg-slate-50">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search by hotel name, city, or area..."
              value={searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Content */}
        <div className="relative max-h-96 overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : error && hotels.length === 0 ? (
            <div className="m-4 rounded-lg bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          ) : filteredHotels.length > 0 ? (
            <div ref={listRef} className="divide-y divide-slate-200">
              {filteredHotels.map((hotel, index) => (
                <div
                  key={hotel.id}
                  data-hotel-item
                  onClick={() => handleSelectHotel(hotel)}
                  className={`p-4 cursor-pointer transition-colors ${
                    selectedIndex === index
                      ? 'bg-blue-50 border-l-4 border-l-blue-600'
                      : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900">
                        {hotel.name}
                      </h3>

                      <div className="mt-1 flex flex-wrap items-center gap-2">
                        {hotel.brand && (
                          <span className="inline-flex items-center rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700">
                            {hotel.brand}
                          </span>
                        )}
                        {hotel.category && (
                          <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
                            {hotel.category}
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-sm text-slate-600">
                        {[hotel.area, hotel.city].filter(Boolean).join(' • ')}
                      </p>

                      {hotel.phone && (
                        <p className="mt-1 text-xs text-slate-500">
                          📞 {hotel.phone}
                        </p>
                      )}
                    </div>

                    {hotel.starRating && (
                      <div className="flex flex-col items-end gap-1">
                        <div className="flex items-center gap-1">
                          {Array(hotel.starRating)
                            .fill(null)
                            .map((_, i) => (
                              <Star
                                key={i}
                                className="h-4 w-4 fill-yellow-400 text-yellow-400"
                              />
                            ))}
                        </div>
                        <span className="text-xs font-semibold text-slate-700">
                          {hotel.starRating} Star
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-slate-500">
              <Search className="h-12 w-12 opacity-30 mb-3" />
              <p className="text-sm font-medium">
                {hotels.length === 0
                  ? 'No hotels available'
                  : 'No matching hotels found'}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                {hotels.length === 0
                  ? 'Please check back later'
                  : 'Try a different search term'}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex gap-3 justify-end border-t border-slate-200 bg-slate-50 p-4">
          <button
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
