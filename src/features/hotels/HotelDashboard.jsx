import React, { useState, useEffect } from 'react';
import { getHotels, getHotelById } from '../../api/hotelService';
import { mockHotels } from '../../data/mockData';
import { Search, Bed, RefreshCw, Eye, MapPin, Sparkles, Sliders, Check, HelpCircle, X, Info } from 'lucide-react';

export default function HotelDashboard({ token, demoMode, triggerError }) {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [page, setPage] = useState(0);
  const [size] = useState(9);
  const [totalPages, setTotalPages] = useState(0);
  const [loadingDetail, setLoadingDetail] = useState(false);

  // Load the overall hotels list from microservice/sandbox
  const loadHotels = async () => {
    setLoading(true);
    setSelectedHotel(null);
    if (demoMode) {
      setTimeout(() => {
        setHotels(mockHotels);
        setLoading(false);
      }, 400);
    } else {
      try {
        const data = await getHotels(page, size);
        console.log("Backend Response:", data);
        const hotelItems = Array.isArray(data) ? data : data.content || [];
        setHotels(hotelItems);
        setTotalPages(Array.isArray(data) ? 1 : data.totalPages || 1);
      } catch (error) {
        console.error("Error loading live hotels from Port 8082:", error);
        // Alert the administrator of Port 8082 being unreachable
        triggerError('8082', 'Hotel Microservice', error.message || 'Connection refused or token expired');
        setHotels([]);
      } finally {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    loadHotels();
  }, [demoMode, token, page]);

  // Load specific hotel details by ID
  const handleViewHotelDetail = async (hotelId) => {
    setLoadingDetail(true);
    if (demoMode) {
      setTimeout(() => {
        const localHotel = mockHotels.find(h => h.id === hotelId);
        // Add mock amenities if they don't exist
        const updatedHotel = {
          ...localHotel,
          amenities: localHotel?.amenities || ["Exclusive Lounge", "Wellness Center", "Fine Dining", "In-Suite Automation"]
        };
        setSelectedHotel(updatedHotel);
        setLoadingDetail(false);
      }, 300);
    } else {
      try {
        const data = await getHotelById(hotelId, token);
        setSelectedHotel(data || null);
      } catch (error) {
        console.error(`Error loading hotel ${hotelId} from Port 8082:`, error);
        triggerError('8082', 'Hotel Microservice', `Failed to retrieve specific hotel record for ID ${hotelId}.`);
      } finally {
        setLoadingDetail(false);
      }
    }
  };

  // Search filter matching name, location or tags
  const filteredHotels = (hotels || []).filter((hotel) => {
  const term = searchQuery.toLowerCase();

  const location =
    `${hotel.address || ""} ${hotel.city || ""} ${hotel.state || ""}`
      .toLowerCase();

  return (
    (hotel.name || "").toLowerCase().includes(term) ||
    location.includes(term) ||
    (hotel.description || "").toLowerCase().includes(term) ||
    (hotel.id || "").toLowerCase().includes(term)
  );
});

  return (
    <div className="space-y-6 font-sans">
      
      {/* Overview header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-md">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
            <Bed className="w-5 h-5 text-emerald-400" />
            <span>Hotels Directory Directory</span>
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Inquire, audit, and inspect property descriptions, locations, and high-tier luxury amenities.
          </p>
        </div>

        {/* Source info tag */}
        <div className="flex items-center space-x-2 self-start md:self-auto">
          <span className="text-xs text-slate-400 font-mono">Microservice URI:</span>
          <span className="text-xs px-2.5 py-1 font-mono rounded bg-slate-950 border border-slate-800 text-emerald-400">
            {demoMode ? 'sandbox-memory' : 'http://localhost:8082'}
          </span>
          <button 
            onClick={loadHotels} 
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all border border-slate-750" 
            title="Refresh directory list"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Listing Column (fills width if no card is inspected) */}
        <div className={`space-y-4 ${selectedHotel ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
          
          {/* Quick interactive search */}
          <div className="flex bg-slate-900 p-3.5 rounded-xl border border-slate-800 shadow-sm">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="search-hotel-input"
                type="text"
                placeholder="Search by hotel name, location string, descriptions, or listing identifier..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 text-slate-100 placeholder-slate-500 text-xs pl-9 pr-4 py-2 rounded-lg border border-slate-800 focus:outline-none focus:border-emerald-500 transition-all font-mono"
              />
            </div>
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="ml-2 text-xs text-slate-400 hover:text-slate-200 px-3 py-2 bg-slate-820 rounded-lg hover:bg-slate-700 transition"
              >
                Clear
              </button>
            )}
          </div>

          {/* List display states */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" id="hotels-skeleton-list">
              {[1, 2, 3].map((idx) => (
                <div key={idx} className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3 animate-pulse">
                  <div className="w-12 h-4 bg-slate-800 rounded"></div>
                  <div className="h-5 bg-slate-800 rounded w-5/6"></div>
                  <div className="h-3 bg-slate-800 rounded w-1/3"></div>
                  <div className="h-3 bg-slate-800 rounded w-full pt-2"></div>
                  <div className="h-3 bg-slate-800 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          ) : filteredHotels.length === 0 ? (
            /* Graceful Empty fallbacks with friendly placeholder text */
            <div className="flex flex-col items-center justify-center py-16 px-4 bg-slate-900/60 rounded-2xl border border-dashed border-slate-800 text-center" id="hotels-empty-state">
              <div className="w-12 h-12 rounded-full bg-slate-950/80 flex items-center justify-center text-slate-500 mb-4">
                <Bed className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold text-slate-350">No hotels found</p>
              <p className="text-xs text-slate-500 mt-1 max-w-sm">
                No properties returned. Add rows in the Hotel Spring Boot Database or search under alternative keywords.
              </p>
            </div>
          ) : (
            /* Actual Responsive Interactive Directory Grids */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 font-sans" id="hotels-grid">
              {filteredHotels.map((hotel) => {
                const isSelected = selectedHotel && selectedHotel.id === hotel.id;
                return (
                  <div
                    key={hotel.id}
                    id={`hotel-card-${hotel.id}`}
                    onClick={() => handleViewHotelDetail(hotel.id)}
                    className={`bg-slate-900/90 hover:bg-slate-850 p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between group ${
                      isSelected 
                        ? 'border-emerald-500 shadow-md shadow-emerald-950/20 bg-slate-850' 
                        : 'border-slate-800 hover:border-slate-700 shadow-sm'
                    }`}
                  >
                    <div>
                      {/* Location text badge */}
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-mono tracking-widest text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full uppercase">
                          Property Listing
                        </span>
                        <span className="text-[10px] font-mono text-slate-500">ID: {hotel.id}</span>
                      </div>

                      {/* Title block */}
                      <h4 className="text-sm font-bold text-slate-100 group-hover:text-emerald-400 transition-colors mt-3">
                        {hotel.name || <span className="italic text-slate-550">Unnamed Property</span>}
                      </h4>

                      {/* Map pin */}
                      <p className="text-xs text-slate-400 mt-1.5 flex items-center space-x-1">
                        <MapPin className="w-3.5 h-3.5 text-rose-450 text-slate-500 group-hover:text-amber-500 transition-colors" />
                        <span>
  {hotel.address
    ? `${hotel.address}, ${hotel.city}`
    : "Location Unspecified"}
</span>
                      </p>

                      {/* Brief description */}
                      <p className="text-xs text-slate-400 mt-3.5 line-clamp-2 leading-relaxed">
                        {hotel.description || <span className="italic text-slate-500">No layout reviews entered yet.</span>}
                      </p>
                    </div>

                    {/* Bottom drill down tag */}
                    <div className="mt-4 pt-3 border-t border-slate-850 flex items-center justify-between text-xs">
                      <span className="text-[10px] font-mono text-slate-500">Click to audit detail nodes</span>
                      <span className="text-emerald-400 group-hover:translate-x-1 transition-transform">&rarr;</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>

        <div className="flex justify-center items-center gap-3 mt-8">

    <button
        disabled={page === 0}
        onClick={() => setPage(page - 1)}
        className="px-4 py-2 rounded bg-blue-500 text-white disabled:bg-gray-300"
    >
        Previous
    </button>

    <span className="font-semibold">
        Page {page + 1} of {totalPages}
    </span>

    <button
        disabled={page + 1 >= totalPages}
        onClick={() => setPage(page + 1)}
        className="px-4 py-2 rounded bg-blue-500 text-white disabled:bg-gray-300"
    >
        Next
    </button>

</div>

        {/* Selected Hotel Drilldown Sidebar Panel */}
        {selectedHotel && (
          <div className="bg-slate-900 border border-emerald-500/40 rounded-2xl p-6 space-y-6 shadow-xl relative animate-fade-in" id="hotel-details-panel">
            <button 
              onClick={() => setSelectedHotel(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-100 transition border border-slate-850"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-3">
              <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full inline-block">
                Comprehensive Property Audit
              </span>
              <h3 className="text-base font-bold text-slate-100">
                {selectedHotel.name || 'Unnamed Property'}
              </h3>
              <p className="text-xs text-slate-400 flex items-center space-x-1 font-sans">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>
                  {selectedHotel.address
                    ? `${selectedHotel.address}, ${selectedHotel.city}`
                    : "Location Unspecified"}
                </span>
              </p>
            </div>

            <hr className="border-slate-850" />

            {/* Main content block */}
            <div className="space-y-4">
              <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-1.5">
                <p className="text-[10px] font-mono uppercase text-slate-500">Hotel Narrative Description</p>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {selectedHotel.description || "Narrative description not yet populated inside the microservice database database."}
                </p>
              </div>

              {/* Amenities pill loop */}
              <div className="space-y-2">
                <p className="text-[10px] font-mono uppercase text-slate-500 flex items-center space-x-1">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Standard Catalog Amenities</span>
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {(selectedHotel.amenities || ["Exclusive Suite", "Geothermal Baths", "Room Butler Service", "Fiber Internet", "Valet Parking"]).map((amenity, index) => (
                    <span 
                      key={index} 
                      className="text-[10px] font-mono bg-slate-950 border border-slate-850 text-slate-350 px-2 py-1 rounded"
                    >
                      ✓ {amenity}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-850/60 flex items-center space-x-2 text-[10px] text-slate-400 font-mono">
              <Info className="w-3.5 h-3.5 text-emerald-400" />
              {/* <span>Reference Node synced via Port 8082.</span> */}
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
