import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom'; 
import Hero from '../components/Hero';
import HotelCard from '../components/HotelCard';
import { getHotels } from '../api/hotelService';

export default function Home() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadHotels = async () => {
      try {
        const data = await getHotels();
        if (mounted) {
          setHotels(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        console.error('Failed to load hotels', error);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadHotels();

    return () => {
      mounted = false;
    };
  }, []);

  const featuredHotels = hotels.slice(0, 6);

  return (
    <div className="space-y-10">
      <Hero />

      <section className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-blue-700">Featured stays</p>
            <h2 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">
              Browse the latest hotels In Indore
            </h2>
          </div>
          {/* Enhanced text contrast (slate-700) to stand out against the new gradient background */}
          <p className="text-sm text-slate-700 max-w-xl">
             Here You  got All hotel details reviews
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              /* UPDATED: Glassmorphism skeleton loader instead of solid gray */
              <div 
                key={index} 
                className="h-72 animate-pulse rounded-[24px] bg-white/40 backdrop-blur-md border border-white/60 shadow-[0_8px_30px_rgba(15,23,42,0.04)]" 
              />
            ))}
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {featuredHotels.length > 0 ? (
              featuredHotels.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} />
              ))
            ) : (
             <div className="col-span-3 py-20 flex flex-col items-center justify-center text-center text-lg text-slate-700 gap-4">
                {/* <p>No featured hotels found right now.</p> */}
                
                {/* Replaced the empty button with a styled Link, added a soft shadow */}
                <Link 
                  to="/hotels" 
                  className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 hover:shadow-blue-600/30"
                >
                  Explore All Hotels
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </section>
    </div>
  );
}