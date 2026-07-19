import React, { useEffect, useMemo, useState } from "react";
import { Search, MessageCircle } from "lucide-react";
import HotelCard from "../components/HotelCard";
import { getHotels } from "../api/hotelService";

export default function Hotels() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [size] = useState(6);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    let mounted = true;

    const loadHotels = async () => {
      try {
        const data = await getHotels(page, size);
        if (!mounted) return;

        if (Array.isArray(data)) {
          setHotels(data);
          setTotalPages(Math.max(1, Math.ceil(data.length / size)));
        } else {
          setHotels(data.content || []);
          setTotalPages(data.totalPages || 1);
        }
      } catch (error) {
        console.error("Failed to load hotels", error);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadHotels();
    return () => {
      mounted = false;
    };
  }, [page, size]);

  const filteredHotels = useMemo(() => {
    const term = search.toLowerCase().trim();
    if (!term) return hotels;

    return hotels.filter((hotel) => {
      const values = [hotel.name, hotel.city, hotel.location, hotel.address, hotel.about, hotel.description]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return values.includes(term);
    });
  }, [hotels, search]);

  return (
    <div className="space-y-6">
      {/* 1. Glassmorphism Header & Search Container */}
      <div className="rounded-[24px] border border-white/90 bg-white/90 p-6 bg-gradient-to-r from-slate-200 via-[#b5d2e6] via-[#eaf1f7] to-orange-50/70  backdrop-blur-md shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium text-blue-700">Browse stays</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Hotels</h1>
            <p className="mt-2 text-sm text-slate-700">Search hotel listings loaded</p>
          </div>
          
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
  {/* <button
    type="button"
    onClick={handleFetchAiSuggestions}
    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/30 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-fuchsia-500/40 active:scale-95"
  >
    <MessageCircle className="h-4 w-4" />
    AI Assistant
  </button> */}
  
  <div className="flex items-center gap-3 w-full max-w-md rounded-xl border border-slate-200 bg-white/95 px-3 py-2 shadow-sm focus-within:bg-white transition-colors">
    <Search className="h-5 w-5 text-slate-500" />
    <input
      className="w-full bg-transparent outline-none text-sm text-slate-900 placeholder:text-slate-500"
      placeholder="Search by hotel, city, or description"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  </div>
</div>

        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }).map((_, i) => (
            /* 2. Glassmorphism Loading Skeletons */
            <div 
              key={i} 
              className="h-72 animate-pulse rounded-[24px] bg-white/40 backdrop-blur-md border border-white/60 shadow-[0_8px_30px_rgba(15,23,42,0.04)]" 
            />
          ))}
        </div>
      ) : filteredHotels.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            {/* 3. Glassmorphism Pagination Buttons */}
            <button
              disabled={page === 0}
              onClick={() => setPage((current) => Math.max(0, current - 1))}
              className="rounded-full border border-white/60 bg-white/40 backdrop-blur-md px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-white/60 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>

            <span className="text-sm font-medium text-slate-700 bg-white/40 backdrop-blur-md border border-white/60 px-4 py-2 rounded-full">
              Page {page + 1} of {totalPages}
            </span>

            <button
              disabled={page + 1 >= totalPages}
              onClick={() => setPage((current) => Math.min(totalPages - 1, current + 1))}
              className="rounded-full border border-white/60 bg-white/40 backdrop-blur-md px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-white/60 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </>
      ) : (
        /* 4. Glassmorphism Empty State */
        <div className="rounded-[24px] border border-dashed border-white/60 bg-white/30 backdrop-blur-md p-12 text-center text-slate-600 shadow-sm">
          <Search className="mx-auto h-8 w-8 text-slate-400 mb-3" />
          <p className="text-lg font-medium text-slate-700">No hotels match your search.</p>
          <p className="mt-1 text-sm text-slate-500">Try adjusting your filters or search terms.</p>
        </div>
      )}
    </div>
  );
}