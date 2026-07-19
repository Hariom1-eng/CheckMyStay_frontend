import React from 'react';
import { Globe2, Heart, MapPin, Phone, Share2, Sparkles } from 'lucide-react';

export default function HotelSidebar({ hotel, onWishlist, onShare }) {
  return (
    <aside className="space-y-4 rounded-[32px] border border-slate-200 bg-white p-5 shadow-[0_16px_40px_rgba(15,23,42,0.06)] sm:p-6">
      <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-slate-50">
        <img src={hotel.heroImage} alt={`${hotel.name} preview`} className="h-44 w-full object-cover" />
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-blue-600">Hotel overview</p>
            <h2 className="mt-1 text-2xl font-semibold text-slate-900">{hotel.name}</h2>
          </div>
          <div className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">{hotel.category}</div>
        </div>
        <p className="text-sm leading-7 text-slate-600">{hotel.description}</p>
      </div>

      <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <MapPin className="h-4 w-4 text-blue-600" /> {hotel.location}
        </div>
        <div className="mt-4 grid gap-3 text-sm text-slate-600">
          <div className="flex items-center justify-between rounded-2xl bg-white px-3 py-2">
            <span>Hotel ID</span>
            <span className="font-semibold text-slate-900">{hotel.id}</span>
          </div>
          <div className="rounded-2xl bg-white px-3 py-3">
            <p className="font-semibold text-slate-900">About</p>
            <p className="mt-1 leading-6">{hotel.about}</p>
          </div>
        </div>
      </div>

      <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <Sparkles className="h-4 w-4 text-blue-600" /> Quick details
        </div>
        <div className="mt-4 space-y-3 text-sm text-slate-600">
          <div className="flex items-center justify-between rounded-2xl bg-white px-3 py-2">
            <span className="inline-flex items-center gap-2"><Phone className="h-4 w-4 text-blue-600" /> Phone</span>
            <span className="font-semibold text-slate-900">{hotel.phone}</span>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-white px-3 py-2">
            <span className="inline-flex items-center gap-2"><Globe2 className="h-4 w-4 text-blue-600" /> Website</span>
            <span className="font-semibold text-slate-900">{hotel.website}</span>
          </div>
        </div>
      </div>

      <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
        <div className="mb-3 text-sm font-semibold text-slate-900">Map preview</div>
        <div className="overflow-hidden rounded-[20px] border border-slate-200 bg-white">
          <img src={hotel.mapPreview} alt="Map preview" className="h-32 w-full object-cover" />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={onWishlist}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
        >
          <Heart className="h-4 w-4" /> Wishlist
        </button>
        <button
          onClick={onShare}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
        >
          <Share2 className="h-4 w-4" /> Share
        </button>
      </div>
    </aside>
  );
}
