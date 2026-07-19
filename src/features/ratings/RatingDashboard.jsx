import React, { useState, useEffect } from 'react';
import { getAllRatings, getRatingsByUserId } from '../../api/ratingService';
import { mockRatings, mockUsers, mockHotels } from '../../data/mockData';
import { MessageSquare, RefreshCw, Star, Filter, Heart, User, Bed, Sliders, Hash, ShieldAlert, Check } from 'lucide-react';

export default function RatingDashboard({ token, demoMode, triggerError }) {
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [starFilter, setStarFilter] = useState('all');
  const [userQueryFilter, setUserQueryFilter] = useState('all');
  const [hotelQueryFilter, setHotelQueryFilter] = useState('all');

  // Load ratings from endpoint or sandbox
  const loadRatings = async () => {
    setLoading(true);
    if (demoMode) {
      setTimeout(() => {
        setRatings(mockRatings);
        setLoading(false);
      }, 400);
    } else {
      try {
        const data = await getAllRatings(token);
        setRatings(data || []);
      } catch (error) {
        console.error("Error loading live ratings from Port 8083:", error);
        // Alert the administrator of Port 8083 being unreachable
        triggerError('8083', 'Rating Feedback Engine', error.message || 'Connection refused or token expired');
        setRatings([]);
      } finally {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    loadRatings();
  }, [demoMode, token]);

  // Load rating details dynamically by individual user ID
  const handleFilterByUserId = async (userId) => {
    if (userId === 'all') {
      loadRatings();
      return;
    }
    setLoading(true);
    if (demoMode) {
      setTimeout(() => {
        const filtered = mockRatings.filter(r => r.userId === userId);
        setRatings(filtered);
        setLoading(false);
      }, 300);
    } else {
      try {
        const data = await getRatingsByUserId(userId, token);
        setRatings(data || []);
      } catch (error) {
        console.error(`Error loading user ${userId} ratings from Port 8083:`, error);
        triggerError('8083', 'Rating Feedback Engine', `Failed to retrieve ratings for user ID ${userId}.`);
        setRatings([]);
      } finally {
        setLoading(false);
      }
    }
  };

  // Trigger loading when user filter dropdown changes
  const handleUserFilterChange = (selectedVal) => {
    setUserQueryFilter(selectedVal);
    handleFilterByUserId(selectedVal);
  };

  // Helper resolvers to cross-reference IDs with beautiful tags in UI
  const getUserName = (userId) => {
    const matched = mockUsers.find(u => u.id === userId);
    return matched ? matched.name : `User ${userId}`;
  };

  const getHotelName = (hotelId) => {
    const matched = mockHotels.find(h => h.id === hotelId);
    return matched ? matched.name : `Hotel ${hotelId}`;
  };

  // Post-fetching filtering for client operations
  const finalFilteredRatings = (ratings || []).filter(item => {
    // Star filtering
    if (starFilter !== 'all' && Number(item.rating) !== Number(starFilter)) {
      return false;
    }
    // Hotel filtering
    if (hotelQueryFilter !== 'all' && item.hotelId !== hotelQueryFilter) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6 font-sans">
      
      {/* Narrative block */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-md">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
            <MessageSquare className="w-5 h-5 text-emerald-400" />
            <span>Rating & Feedback Engine</span>
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Audit and query real-time guest reviews cross-referencing user and hotel indices.
          </p>
        </div>

        {/* Source info tag */}
        <div className="flex items-center space-x-2 self-start md:self-auto">
          <span className="text-xs text-slate-400 font-mono">Microservice URI:</span>
          <span className="text-xs px-2.5 py-1 font-mono rounded bg-slate-950 border border-slate-800 text-emerald-400">
            {demoMode ? 'sandbox-memory' : 'http://localhost:8083'}
          </span>
          <button 
            onClick={() => {
              setStarFilter('all');
              setUserQueryFilter('all');
              setHotelQueryFilter('all');
              loadRatings();
            }} 
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all border border-slate-755" 
            title="Reset filters and reload list"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Advanced dynamic matrices panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
        
        {/* User filter */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-mono uppercase text-slate-500 tracking-wider">
            Filter by User ID (Service Query)
          </label>
          <div className="relative">
            <select
              id="rating-user-select"
              value={userQueryFilter}
              onChange={(e) => handleUserFilterChange(e.target.value)}
              className="w-full bg-slate-950 text-slate-200 text-xs rounded-lg border border-slate-800 px-3 py-2.5 outline-none focus:border-emerald-500 font-medium"
            >
              <option value="all">🔍 Show all users records</option>
              {mockUsers.map(user => (
                <option key={user.id} value={user.id}>{user.name} ({user.id})</option>
              ))}
            </select>
          </div>
        </div>

        {/* Hotel Filter */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-mono uppercase text-slate-500 tracking-wider">
            Filter by Hotel ID (Client view)
          </label>
          <div className="relative">
            <select
              id="rating-hotel-select"
              value={hotelQueryFilter}
              onChange={(e) => setHotelQueryFilter(e.target.value)}
              className="w-full bg-slate-950 text-slate-200 text-xs rounded-lg border border-slate-800 px-3 py-2.5 outline-none focus:border-emerald-500 font-medium"
            >
              <option value="all">🏨 All hotels selected</option>
              {mockHotels.map(h => (
                <option key={h.id} value={h.id}>{h.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Score filter */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-mono uppercase text-slate-500 tracking-wider">
            Filter by Feedback Score
          </label>
          <div className="relative">
            <select
              id="rating-star-select"
              value={starFilter}
              onChange={(e) => setStarFilter(e.target.value)}
              className="w-full bg-slate-950 text-slate-200 text-xs rounded-lg border border-slate-800 px-3 py-2.5 outline-none focus:border-emerald-500 font-medium"
            >
              <option value="all">★ All scores (1-5 Stars)</option>
              <option value="5">★★★★★ Exceptional (5/5)</option>
              <option value="4">★★★★☆ Highly Satisfactory (4/5)</option>
              <option value="3">★★★☆☆ Moderate Quality (3/5)</option>
              <option value="2">★★☆☆☆ Below Average (2/5)</option>
              <option value="1">★☆☆☆☆ Poor Service (1/5)</option>
            </select>
          </div>
        </div>

      </div>

      {/* Ratings Listings content */}
      {loading ? (
        <div className="space-y-4" id="ratings-skeleton-list">
          {[1, 2, 3].map((idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-3 animate-pulse">
              <div className="flex items-center justify-between">
                <div className="h-4 bg-slate-800 rounded w-1/4"></div>
                <div className="h-3 bg-slate-800 rounded w-10"></div>
              </div>
              <div className="h-3 bg-slate-800 rounded w-full"></div>
              <div className="h-3 bg-slate-800 rounded w-5/6"></div>
              <div className="flex space-x-4 pt-1">
                <div className="h-3 bg-slate-800 rounded w-16"></div>
                <div className="h-3 bg-slate-800 rounded w-20"></div>
              </div>
            </div>
          ))}
        </div>
      ) : finalFilteredRatings.length === 0 ? (
        /* Graceful Empty fallbacks with friendly placeholder text */
        <div className="flex flex-col items-center justify-center py-20 px-4 bg-slate-900/60 rounded-2xl border border-dashed border-slate-800 text-center" id="ratings-empty-state">
          <div className="w-12 h-12 rounded-full bg-slate-950/80 flex items-center justify-center text-slate-500 mb-4">
            <Star className="w-6 h-6 text-slate-600" />
          </div>
          <p className="text-sm font-semibold text-slate-350">No ratings listed</p>
          <p className="text-xs text-slate-550 mt-1 max-w-sm">
            No guest remarks match the selected filters or were returned from the microservice storage database.
          </p>
          {(starFilter !== 'all' || userQueryFilter !== 'all' || hotelQueryFilter !== 'all') && (
            <button
              onClick={() => {
                setStarFilter('all');
                setUserQueryFilter('all');
                setHotelQueryFilter('all');
              }}
              className="mt-4 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-emerald-400 font-sans font-medium text-xs rounded-xl border border-slate-750 transition"
            >
              Reset Filters
            </button>
          )}
        </div>
      ) : (
        /* Layout Grid */
        <div className="space-y-4 font-sans" id="ratings-feed">
          {finalFilteredRatings.map((item) => {
            return (
              <div
                key={item.id}
                id={`rating-card-${item.id}`}
                className="bg-slate-900 hover:bg-slate-850 p-6 rounded-2xl border border-slate-800 hover:border-slate-700 shadow-sm transition-all duration-300"
              >
                {/* Header segment inside card */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="flex items-center space-x-2">
                    <Stars rating={item.rating} />
                    <span className="text-[10px] font-mono text-slate-500 bg-slate-950 border border-slate-850 px-2 py-0.5 rounded uppercase">
                      Score: {item.rating}/5
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">ID: {item.id}</span>
                </div>

                {/* Feedback Body text */}
                <p className="text-xs text-slate-300 italic mt-4 leading-relaxed font-sans border-l-2 border-slate-805 pl-4 bg-slate-950/10 py-1.5">
                  &ldquo;{item.feedback || 'No written comments cataloged on this rating item.'}&rdquo;
                </p>

                {/* Footnotes referencing user / hotel badges */}
                <div className="mt-5 pt-4 border-t border-slate-850/60 flex flex-wrap gap-4 items-center text-xs text-slate-400">
                  <div className="flex items-center space-x-1.5 bg-slate-950 px-3.5 py-1.5 rounded-xl border border-slate-850">
                    <User className="w-3.5 h-3.5 text-slate-500" />
                    <div>
                      <p className="text-[9px] font-mono uppercase text-slate-550 leading-none mb-0.5">Guest Profile</p>
                      <span className="text-[11px] font-medium text-slate-200">{getUserName(item.userId)}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1.5 bg-slate-950 px-3.5 py-1.5 rounded-xl border border-slate-850">
                    <Bed className="w-3.5 h-3.5 text-slate-500" />
                    <div>
                      <p className="text-[9px] font-mono uppercase text-slate-550 leading-none mb-0.5">Inspected Hotel</p>
                      <span className="text-[11px] font-medium text-slate-200">{getHotelName(item.hotelId)}</span>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}

// Small helper to render visual glowing star segments
function Stars({ rating }) {
  const starsArray = [1, 2, 3, 4, 5];
  return (
    <div className="flex space-x-1 text-amber-400">
      {starsArray.map((starIdx) => {
        const isFilled = starIdx <= Number(rating);
        return (
          <Star 
            key={starIdx} 
            className={`w-4 h-4 ${isFilled ? 'fill-amber-400 text-amber-400' : 'text-slate-700'}`} 
          />
        );
      })}
    </div>
  );
}
