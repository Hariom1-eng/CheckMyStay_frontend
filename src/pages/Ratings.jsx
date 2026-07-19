import React, { useEffect, useMemo, useState } from 'react';
import { Search, Star, Plus } from 'lucide-react';
import { getRatings } from '../api/ratingService';
import { getHotels } from '../api/hotelService';
import { getUsers } from '../api/userService';
import { useUser } from '../contexts/UserContext';
import HotelSearchModal from '../components/HotelSearchModal';
import ReviewModal from '../components/ReviewModal';
import AddHotelModal from '../components/AddHotelModal';
import { Building2 } from 'lucide-react';

export default function Ratings() {
  const { user } = useUser();
  const [ratings, setRatings] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [showHotelSearch, setShowHotelSearch] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [showAddHotelModal, setShowAddHotelModal] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState(null);

  // Load data on mount (Requirement 10 - Load once)
  useEffect(() => {
    let mounted = true;

    const loadData = async () => {
      try {
        const [ratingsData, hotelsData, usersData] = await Promise.all([
          getRatings(),
          getHotels(),
          getUsers()
        ]);

        if (!mounted) return;

        setRatings(Array.isArray(ratingsData) ? ratingsData : []);
        setHotels(Array.isArray(hotelsData) ? hotelsData : []);
        setUsers(Array.isArray(usersData) ? usersData : []);
      } catch (error) {
        console.error('Failed to load data', error);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadData();
    return () => {
      mounted = false;
    };
  }, []);

  // Filter ratings by logged-in user (Requirement 3)
  const ratingList = useMemo(() => {
    const term = search.toLowerCase().trim();
    const getHotelName = (hotelId) =>
      hotels.find((hotel) => String(hotel.id) === String(hotelId))?.name ||
      'Unknown hotel';
    const getUserName = (userId) =>
      users.find((user) => String(user.id) === String(userId))?.name ||
      'Unknown user';

    return ratings
      .filter((rating) => {
        // Only show ratings from logged-in user
        if (user && String(rating.userId) !== String(user.id)) return false;

        if (!term) return true;
        const values = [
          getHotelName(rating.hotelId),
          getUserName(rating.userId),
          rating.id,
          rating.title,
          rating.feedback,
          rating.description,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return values.includes(term);
      })
      .map((rating) => ({
        ...rating,
        hotelName: getHotelName(rating.hotelId),
        userName: getUserName(rating.userId),
      }));
  }, [ratings, search, hotels, users, user]);

  // Handle hotel selection (Requirement 4)
  const handleHotelSelect = (hotel) => {
    setSelectedHotel(hotel);
    setShowHotelSearch(false);
    setShowReviewModal(true);
  };

  // Handle review submission (Requirement 8)
  const handleReviewSubmitted = async () => {
    setShowReviewModal(false);
    setSelectedHotel(null);

    // Reload ratings from backend
    try {
      const updatedRatings = await getRatings();
      setRatings(Array.isArray(updatedRatings) ? updatedRatings : []);
    } catch (error) {
      console.error('Failed to reload ratings', error);
    }
  };

  // Handle hotel addition
  const handleHotelAdded = async (hotelData) => {
    try {
      // Mock API call or you can implement actual API call here
      // await addHotel(hotelData);
      console.log('Hotel added:', hotelData);
      setShowAddHotelModal(false);
      
      // Optionally reload hotels
      const hotelsData = await getHotels();
      setHotels(Array.isArray(hotelsData) ? hotelsData : []);
    } catch (error) {
      console.error('Failed to add hotel', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-[24px] border border-white/90 bg-white/90 p-6 bg-gradient-to-r from-slate-200 via-[#b5d2e6] via-[#eaf1f7] to-orange-50/70  backdrop-blur-md shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium text-blue-600">Rating feed</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
              My Ratings
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Your hotel ratings and reviews.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="flex items-center gap-3 w-full sm:max-w-md rounded-xl border border-slate-300 bg-slate-50 px-3 py-2">
              <Search className="h-5 w-5 text-slate-400" />
              <input
                className="w-full bg-transparent outline-none text-sm text-slate-700"
                placeholder="Search by hotel, user, or rating"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button
              onClick={() => setShowAddHotelModal(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700 transition-colors whitespace-nowrap"
            >
              <Building2 className="h-4 w-4" />
              Add Hotel
            </button>
            <button
              onClick={() => setShowHotelSearch(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap"
            >
              <Plus className="h-4 w-4" />
              Add Review
            </button>
          </div>
        </div>
      </div>

      {/* Ratings List */}
      {loading ? (
        <div className="grid grid-cols-1 gap-6">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-36 animate-pulse rounded-[24px] bg-slate-200"
            />
          ))}
        </div>
      ) : ratingList.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          {ratingList.map((rating) => (
            <div
              key={rating.id}
              className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_4px_12px_rgba(15,23,42,0.06)]"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">
                    {hotels?.find(h => String(h.id) === String(rating.hotelId))?.name || 'Hotels'}
                  </p>
                  <h2 className="mt-2 text-xl font-semibold text-slate-900">
                    {rating.title || 'Guest feedback'}
                  </h2>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
                  <Star className="h-4 w-4" /> {rating.rating ?? rating.stars ?? 'N/A'}
                </div>
              </div>

              {/* <p className="mt-4 text-sm leading-6 text-slate-600">
                {rating.feedback ||
                  rating.description ||
                  rating.comment ||
                  'No review text available.'}
              </p> */}

             <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-500">
  <span className="font-medium text-slate-700">Reviewer:</span>{' '}
  
  {/* Check if there is a logged-in user, and if their ID matches the rating's user ID */}
  {user && String(rating.userId) === String(user.id) ? (
    <span className="font-bold text-blue-600">You</span>
  ) : (
    rating.userName || rating.userId || 'Guest'
  )}
  
  <span className="font-medium text-slate-700">Rating ID:</span>{' '}
  
  {/* Changed from rating.id to rating.ratingId to match your Spring Boot backend */}
  {rating.ratingId}
</div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-[24px] border border-dashed border-slate-200 bg-white p-10 text-center text-slate-500">
          No ratings were found. Create your first review!
        </div>
      )}

      {/* Modals */}
      {showHotelSearch && (
        <HotelSearchModal
          onSelectHotel={handleHotelSelect}
          onClose={() => setShowHotelSearch(false)}
        />
      )}

      {showReviewModal && selectedHotel && (
        <ReviewModal
          hotel={selectedHotel}
          onClose={() => {
            setShowReviewModal(false);
            setSelectedHotel(null);
          }}
          onReviewSubmitted={handleReviewSubmitted}
        />
      )}

      {showAddHotelModal && (
        <AddHotelModal
          onClose={() => setShowAddHotelModal(false)}
          onSubmit={handleHotelAdded}
        />
      )}
    </div>
  );
}
