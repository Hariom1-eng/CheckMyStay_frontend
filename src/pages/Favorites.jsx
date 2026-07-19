import React, { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import HotelCard from '../components/HotelCard';
import { getAllHotels } from '../api/hotelService';
import { useFavorites } from '../contexts/FavoritesContext';

const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'rating', label: 'Rating' },
  { value: 'alphabetical', label: 'Alphabetical' },
];

export default function Favorites() {
  const { favorites } = useFavorites();
  const [hotels, setHotels] = useState([]);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    let canceled = false;
    const loadHotels = async () => {
      try {
        const allHotels = await getAllHotels();
        if (!canceled) setHotels(Array.isArray(allHotels) ? allHotels : allHotels.content || []);
      } catch (error) {
        console.error('Failed to load favorite hotels', error);
      }
    };
    loadHotels();
    return () => {
      canceled = true;
    };
  }, []);

  const favoriteHotels = useMemo(() => {
    const hotelsById = hotels.filter((hotel) => favorites.includes(hotel.id));
    const searched = hotelsById.filter((hotel) => {
      const normalized = `${hotel.name} ${hotel.city} ${hotel.category}`.toLowerCase();
      return normalized.includes(search.toLowerCase());
    });

    return [...searched].sort((a, b) => {
      if (sort === 'rating') return b.rating - a.rating;
      if (sort === 'alphabetical') return a.name.localeCompare(b.name);
      return favorites.indexOf(a.id) - favorites.indexOf(b.id);
    });
  }, [favorites, hotels, search, sort]);

//   return (
//     <div className="space-y-6">
//       <div className="soft-card rounded-3xl p-6">
//         <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//           <div>
//             <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Favorites</h1>
//             <p className="mt-2 text-sm text-slate-500">Your saved hotels are stored locally and rendered with the same premium card layout.</p>
//           </div>
//           <div className="grid gap-3 sm:flex sm:items-center">
//             <label className="relative block">
//               <span className="sr-only">Search favorites</span>
//               <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
//               <input
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 placeholder="Search favorite hotels"
//                 className="soft-input w-full rounded-3xl border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 sm:w-80"
//               />
//             </label>
//             <select
//               value={sort}
//               onChange={(e) => setSort(e.target.value)}
//               className="soft-input w-full rounded-3xl border-slate-200 bg-white py-3 px-4 text-sm text-slate-700 outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 sm:w-52"
//             >
//               {sortOptions.map((option) => (
//                 <option key={option.value} value={option.value}>
//                   Sort by {option.label}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>
//       </div>

//       {favoriteHotels.length === 0 ? (
//         <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center shadow-[0_4px_12px_rgba(15,23,42,0.06)]">
//           <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
//             <Search className="h-6 w-6" />
//           </div>
//           <p className="mt-4 text-base font-medium text-slate-900">You have no saved hotels yet.</p>
//           <p className="mt-2 text-sm text-slate-500">Tap the heart on a hotel card to save it to your favorites.</p>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
//           {favoriteHotels.map((hotel) => (
//             <HotelCard key={hotel.id} hotel={hotel} />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }
return (
  <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">

    {/* Hero Section */}

    <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-slate-200 from-[#e5edf5] via-[#d8dbdd] px-10 py-14 to-[#f8e9db]">

      <div className="absolute inset-0 opacity-10">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-blue-400 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-indigo-500 blur-3xl" />
      </div>

      <div className="relative z-10">

        <h1 className="text-5xl font-black tracking-tight">
          My Wishlist 
        </h1>

        <p className="mt-5 max-w-2xl text-lg text-slate-950">
          Save your favourite hotels and quickly access them whenever you're
          planning your next trip.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">

          <div className="rounded-3xl bg-white/60 p-6 backdrop-blur-xl">

            <p className="text-sm uppercase tracking-widest text-slate-950">
              Saved Hotels
            </p>

            <h2 className="mt-3 text-4xl font-black">
              {favoriteHotels.length}
            </h2>

          </div>

          <div className="rounded-3xl bg-white/60 p-6 backdrop-blur-xl">

            <p className="text-sm uppercase tracking-widest text-slate-950">
              Search
            </p>

            <h2 className="mt-3 text-2xl font-bold">
              Find Faster
            </h2>

          </div>

          <div className="rounded-3xl bg-white/60 p-6 backdrop-blur-xl">

            <p className="text-sm uppercase tracking-widest text-slate-950">
              Premium Hotels
            </p>

            <h2 className="mt-3 text-2xl font-bold">
              Luxury Collection
            </h2>

          </div>

        </div>

      </div>

    </div>

    {/* Search */}

    <div className="mt-10 rounded-[30px] bg-white  p-8 shadow-xl">

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between ">

        <div>

          <h2 className="text-2xl font-bold text-slate-900">
            Search Your Favorites
          </h2>

          <p className="mt-2 text-slate-500">
            Quickly search hotels you've already saved.
          </p>

        </div>

        <div className="flex flex-col gap-4 md:flex-row">

          <div className="relative">

            <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search hotel..."
              className="w-[330px] rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-14 pr-6 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />

          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          >
            {sortOptions.map(option => (
              <option
                key={option.value}
                value={option.value}
              >
                Sort by {option.label}
              </option>
            ))}
          </select>

        </div>

      </div>

    </div>

    {/* Hotels */}

    <div className="mt-12">

      {favoriteHotels.length === 0 ? (

        <div className="rounded-[32px] bg-white p-16 text-center shadow-xl">
{/* 
          <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-pink-100 to-red-100">

            

          </div> */}

          <h2 className="mt-8 text-3xl font-bold">

            No Favorite Hotels Yet

          </h2>

          <p className="mt-4 text-slate-500">

            Save hotels you love and they'll appear here.

          </p>

          <button className="mt-10 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 font-semibold text-white shadow-lg transition hover:scale-105">

            Explore Hotels

          </button>

        </div>

      ) : (

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {favoriteHotels.map(hotel => (

            <HotelCard
              key={hotel.id}
              hotel={hotel}
            />

          ))}

        </div>

      )}

    </div>

  </div>
)
}
