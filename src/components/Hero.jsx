import React, { useState, useEffect } from 'react';
import heroImage from '../assets/main.jpg';
import { motion, AnimatePresence } from 'framer-motion';
import { BadgeCheck, Search, Sparkles } from 'lucide-react';
import SearchBar from './SearchBar';
import img1 from '../assets/images (1).jpg';
import img2 from '../assets/images (2).jpg';
import img3 from '../assets/images (3).jpg';
import img4 from '../assets/images (4).jpg';
import img5 from '../assets/images (5).jpg';
import defaultImg from '../assets/images.jpg';

// Put them in an array for easy cycling
const imagesArray = [heroImage, img1, img2, img3, img4, img5, defaultImg];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  

  // Automatically cycle through images every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % imagesArray.length);
    }, 3000); // 3000ms = 3 seconds

    return () => clearInterval(timer); // Clean up timer on unmount
  }, []);
  
  return (
    // 1. The outer wrapper: Soft gradient background (Blue -> Sky -> Orange)
    <section className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-blue-100 via-sky-50 to-orange-100 shadow-[0_8px_30px_rgba(15,23,42,0.06)] border border-slate-200/50">
      
      {/* 2. Decorative background blobs for a modern, textured look */}
      <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-blue-300/40 blur-[80px] pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-orange-300/30 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 h-64 w-64 rounded-full bg-sky-200/40 blur-[80px] pointer-events-none" />

      {/* 3. The inner layer: A subtle translucent white glass effect */}
      <div className="relative z-10 grid items-center gap-10 bg-white/40 px-6 py-10 backdrop-blur-xl md:grid-cols-2 md:px-10 md:py-14 lg:px-12">
        
        {/* Left Side: Text and Search */}
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-xs font-semibold text-blue-700 shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Premium hotel reviews and booking insights
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.45 }}
            className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl"
          >
            Discover Trusted Hotel Reviews
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.45 }}
            className="mt-5 max-w-xl text-base leading-7 text-slate-700 sm:text-lg"
          >
            Find authentic ratings, verified guest reviews, and hotel insights before booking your next stay.
          </motion.p>

          <div className="mt-8 max-w-2xl shadow-lg shadow-blue-900/5 rounded-[2rem]">
            <SearchBar />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-700">
            <span className="inline-flex items-center gap-2">
              <BadgeCheck className="h-4 w-4 text-emerald-600" />
              Verified guest reviews
            </span>
            <span className="inline-flex items-center gap-2">
              <Search className="h-4 w-4 text-blue-600" />
              Fast search and filtering
            </span>
          </div>
        </div>

        {/* Right Side: Image */}
        <div className="relative hidden md:block">
          <div className="relative aspect-[4/3] w-full rounded-[32px] border border-white/60 bg-white/50 p-4 shadow-[0_12px_40px_rgba(15,23,42,0.08)] backdrop-blur-md overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentIndex}
                src={imagesArray[currentIndex]}
                alt={`Hotel review view ${currentIndex + 1}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full rounded-[24px] object-cover"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}