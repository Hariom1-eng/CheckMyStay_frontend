import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star } from 'lucide-react';
import FavoriteButton from './FavoriteButton';

export default function HotelCard({ hotel }) {
  const location = hotel.location || hotel.address || hotel.city || 'Location unavailable';
  const averageRating = hotel.averageRating ?? hotel.rating ?? 'New';
  const startingPrice = hotel.startingPrice || (hotel.pricePerNight ? `₹${hotel.pricePerNight}` : 'N/A');
 const DEFAULT_IMAGES = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1542314831-c53cd3b827e4?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=80",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-_eUdwFJMUBQV1wju5hoWWpZozuPIyjDUbRNPFtLNmg&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwMNQK67Oj4fNy9Z-Y4AMAjU0fcsAQtoPSFoj9hZaoJA&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUMP-2Io4hsWij5dW9ZnQGS-t1WRgFFOrKsK3brGlKWA&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR937AeAXPngC-Sss0PkG7erx2HQeUbj7iFNK-N0VMhOg&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9Ac7L3wnK2BJlY-UfCC_2Sf6qpYQ8DUU4Ny3_Q0iEwg&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBAY-bbmlT3yrd2L9STLLPI9jWUpLx3BxGcQhDl-6cXA&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmsTODkiYwm8Qt5h80Q2qo5uCKukjjOymMCSGZfTvBfw&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-J4ND1istrXDkIiyIBCg-QVpNPPGaF1y9AnhhVNJvUA&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSo8_ckF5z1IGMYQ1ESW8k8rnPKu9rlQn0OHlol9wJCJg&s"
];

// Pick one based on hotel id
const fallbackImage =
  DEFAULT_IMAGES[
    Math.abs(
      String(hotel.id || hotel.name || "")
        .split("")
        .reduce((sum, ch) => sum + ch.charCodeAt(0), 0)
    ) % DEFAULT_IMAGES.length
  ];

// const imageUrl =
//   hotel.images?.[0] ||
//   hotel.imageUrl ||
//   hotel.image ||
//   fallbackImage;
//  const imageUrl =
//   hotel.images && hotel.images.length > 0
//     ? hotel.images[0]
//     : hotel.imageUrl ||
//       hotel.image ||
//       DEFAULT_IMAGE;
const imageUrl =
  hotel.images?.length > 0 && hotel.images[0]
    ? hotel.images[0]
    : fallbackImage;

  return (
    <div className="group overflow-hidden rounded-[18px] border border-slate-200 bg-white bg-gradient-to-r from-slate-200 via-[#b5d2e6] via-[#eaf1f7] to-orange-50/70  backdrop-blur-md  shadow-[0_4px_12px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(15,23,42,0.10)]">
      <div className="relative overflow-hidden">
        <img
          src={imageUrl}
          alt={hotel.name}
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80';
          }}
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <FavoriteButton hotelId={hotel.id} />
      </div>

      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900">{hotel.name}</h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
              <MapPin className="h-3.5 w-3.5" />
              {location}
            </p>
          </div>
          <div className="text-right">
            <div className="text-base font-bold text-blue-600">{startingPrice}</div>
            <div className="text-xs text-slate-500">/ night</div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 pt-4">
          <div className="flex items-center gap-1 text-sm text-slate-600">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span className="font-medium text-slate-700">{averageRating}</span>
          </div>
          <Link
            to={`/hotels/${hotel.id}`}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-all duration-300 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
