import React from 'react';
import { BadgeCheck, Heart, MapPin, Share2, Star } from 'lucide-react';

export default function HotelHero({ hotel, onWishlist, onShare }) {
  console.log("Hotel Hero Data:", hotel);

  return (
    <section className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
      <div className="relative">
        <img src={hotel.imageUrl} alt={hotel.name} className="h-[320px] w-full object-cover sm:h-[420px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

        <div className="absolute inset-x-0 top-0 flex flex-col gap-4 px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-700 shadow-sm">
              <BadgeCheck className="h-4 w-4 text-blue-600" /> Premium review platform
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={onWishlist}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/70 px-3.5 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-slate-900"
              >
                <Heart className="h-4 w-4 text-rose-400" /> Wishlist
              </button>
              <button
                onClick={onShare}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/90 px-3.5 py-2 text-sm font-semibold text-slate-900 backdrop-blur transition hover:bg-white"
              >
                <Share2 className="h-4 w-4 text-blue-600" /> Share
              </button>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 px-4 pb-4 sm:px-6 sm:pb-6 lg:px-8 lg:pb-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3 text-white">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-600/90 px-3 py-2 text-sm font-semibold shadow-lg shadow-blue-500/20">
                <Star className="h-4 w-4 fill-white" /> {hotel.averageRating} average rating
              </div>
              <div>
                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{hotel.name}</h1>
                <p className="mt-2 flex items-center gap-2 text-sm text-slate-200 sm:text-base">
                  <MapPin className="h-4 w-4 text-blue-300" /> {hotel.location}
                </p>
              </div>
              <p className="max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">{hotel.about}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-[24px] border border-white/10 bg-slate-950/55 p-3 backdrop-blur sm:min-w-[280px]">
              <div className="rounded-2xl bg-white/10 p-3 text-center text-white">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-300">Reviews</p>
                <p className="mt-2 text-xl font-semibold">{hotel.totalReviews}</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-3 text-center text-white">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-300">Verified</p>
                <p className="mt-2 text-xl font-semibold">{hotel.verified}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
