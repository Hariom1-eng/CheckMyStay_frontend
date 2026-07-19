import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Heart, MapPin, Share2, Star, Camera, ExternalLink, Phone } from 'lucide-react';
import { getHotelById } from '../api/hotelService';
import { getRatings , createRating } from '../api/ratingService';
import { getUsers } from '../api/userService';
import ReviewModal from '../components/ReviewModal';
import { useUser } from '../contexts/UserContext';

const notEmpty = (value) => value !== null && value !== undefined && String(value).trim() !== '';
const safe = (value) => (notEmpty(value) ? String(value) : 'Information not available');
const buildArray = (value) => {
  if (!value) return [];
  if (Array.isArray(value)) return value.filter(notEmpty);
  if (typeof value === 'string') return value.split(',').map((item) => item.trim()).filter(Boolean);
  return [];
};

const copyText = async (text, setStatus, successMessage) => {
  try {
    await navigator.clipboard.writeText(text);
    setStatus(successMessage);
  } catch (error) {
    console.error(error);
    setStatus('Copy failed');
  }
  window.setTimeout(() => setStatus(''), 2000);
};

export default function HotelDetails() {
  const { hotelId } = useParams();
  const { user } = useUser();
  const [hotel, setHotel] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [wishlistAdded, setWishlistAdded] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  useEffect(() => {
    let mounted = true;

    const loadData = async () => {
      try {
        const [hotelData, ratingsData, usersData] = await Promise.all([
          getHotelById(hotelId),
          getRatings(),
          getUsers(),
        ]);

        if (!mounted) return;

        setHotel(hotelData);
        setUsers(Array.isArray(usersData) ? usersData : []);
        const ratingList = Array.isArray(ratingsData) ? ratingsData : [];
        setRatings(ratingList.filter((entry) => String(entry.hotelId) === String(hotelId)));
      } catch (error) {
        console.error('Failed to load hotel details', error);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadData();
    return () => {
      mounted = false;
    };
  }, [hotelId]);

  const ratingsWithUser = useMemo(
    () =>
      ratings.map((rating) => ({
        ...rating,
        user: users.find((user) => String(user.id) === String(rating.userId)),
      })),
    [ratings, users]
  );

  const averageRating = useMemo(() => {
    if (!ratings.length) return 'N/A';
    const total = ratings.reduce((sum, rating) => sum + Number(rating.rating ?? rating.stars ?? 0), 0);
    return (total / ratings.length).toFixed(1);
  }, [ratings]);

  const heroLocation = [hotel?.area, hotel?.city, hotel?.state, hotel?.country].filter(Boolean).join(', ');
  const galleryImages = buildArray(hotel?.images);
  const heroImage = hotel?.thumbnail || galleryImages[0] || hotel?.mapImage || '';
  const priceLabel = hotel?.pricePerNight ? `${hotel.currency || ''} ${hotel.pricePerNight}`.trim() : 'Information not available';

  const handleWishlist = () => setWishlistAdded((current) => !current);
  const handleCopyLink = () => copyText(window.location.href, setCopyStatus, 'Link copied');

  const handleCopyContact = () => {
    const lines = [];
    if (hotel?.phone) lines.push(`Phone: ${hotel.phone}`);
    if (hotel?.alternatePhone) lines.push(`Alternate phone: ${hotel.alternatePhone}`);
    if (hotel?.email) lines.push(`Email: ${hotel.email}`);
    if (hotel?.website) lines.push(`Website: ${hotel.website}`);
    const text = lines.length ? lines.join('\n') : 'Information not available';
    copyText(text, setCopyStatus, 'Contact copied');
  };

 const handleReviewSubmit = async () => {
  try {
    const ratings = await getRatings();
    setRatings(ratings.filter(r => String(r.hotelId) === String(hotel.id)));
    setIsReviewModalOpen(false);
  } catch (err) {
    console.error(err);
  }
};

  if (loading) return <LoadingSkeleton />;

  if (!hotel) {
    return (
      <div className="rounded-[24px] border border-white/60 bg-white/40 p-12 text-center backdrop-blur-xl shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
        <p className="text-xl font-bold text-slate-900">Hotel not found</p>
        <p className="mt-2 text-base text-slate-600">Please return to the hotel list to select a valid hotel.</p>
        <Link to="/hotels" className="mt-6 inline-flex rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition-all hover:-translate-y-0.5 hover:bg-blue-700">
          Back to hotels
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header Actions */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
            <Link
              to="/hotels"
              className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/40 backdrop-blur-md px-4 py-2 font-medium text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-white/60"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to hotels
            </Link>
            {heroLocation ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/50 bg-blue-100/50 backdrop-blur-md px-3 py-2 text-blue-800 shadow-sm">
                <MapPin className="h-4 w-4" />
                {heroLocation}
              </span>
            ) : null}
          </div>
          <div>
            <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl drop-shadow-sm">{safe(hotel.name)}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-700 sm:text-base">{safe(hotel.description)}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleWishlist}
            className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold shadow-sm transition-all hover:-translate-y-0.5 ${
              wishlistAdded 
                ? 'border-blue-300 bg-blue-500 text-white shadow-blue-500/30' 
                : 'border-white/60 bg-white/40 backdrop-blur-md text-slate-700 hover:bg-white/60 hover:text-blue-700'
            }`}
          >
            <Heart className={`h-4 w-4 ${wishlistAdded ? 'fill-current' : ''}`} />
            {wishlistAdded ? 'Saved' : 'Save'}
          </button>
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/40 backdrop-blur-md px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-white/60 hover:text-blue-700"
          >
            <Share2 className="h-4 w-4" />
            Copy link
          </button>
        </div>
      </div>

      {copyStatus && (
        <div className="rounded-2xl border border-emerald-200/50 bg-emerald-100/80 backdrop-blur-md px-4 py-3 text-sm font-medium text-emerald-800 shadow-sm transition-all">
          {copyStatus}
        </div>
      )}

      {/* Main Grid */}
      <div className="grid gap-6 xl:grid-cols-[1.7fr_0.95fr]">
        <div className="space-y-6">
          <HotelHeader hotel={hotel} averageRating={averageRating} reviewCount={ratings.length} />
          <HotelGallery images={hotel.images} thumbnail={hotel.thumbnail} mapImage={hotel.mapImage} />
          <HotelOverview hotel={hotel} priceLabel={priceLabel} />
          <HotelLocation hotel={hotel} />
          <HotelContact hotel={hotel} onCopyContact={handleCopyContact} />
          <HotelStayInfo hotel={hotel} />
          <HotelAmenities amenities={hotel.amenities} />
          <NearbyPlaces places={hotel.nearbyPlaces} googleMapLink={hotel.googleMapLink} />
          <ReviewSection
            ratings={ratingsWithUser}
            averageRating={averageRating}
            reviewCount={ratings.length}
            onWriteReview={() => setIsReviewModalOpen(true)}
          />
          <TravelerPhotos
    ratings={ratingsWithUser}
/>
        </div>

        <HotelSidebar
          hotel={hotel}
          averageRating={averageRating}
          reviewCount={ratings.length}
          priceLabel={priceLabel}
          onCopyLink={handleCopyLink}
          onWishlistToggle={handleWishlist}
          wishlistAdded={wishlistAdded}
        />
      </div>

      <FooterInfo hotel={hotel} />
      
      {isReviewModalOpen && (
        <ReviewModal
            hotel={hotel}
            onClose={() => setIsReviewModalOpen(false)}
            onReviewSubmitted={handleReviewSubmit}
        />
      )}
    </div>
  );
}

// ----------------------------------------------------------------------
// Subcomponents (Glassmorphism applied)
// ----------------------------------------------------------------------

const glassCardClasses = "rounded-[24px] border border-white/60 bg-white/40 p-6 backdrop-blur-xl shadow-[0_8px_30px_rgba(15,23,42,0.04)]";

function LoadingSkeleton() {
  return (
    <div className={`space-y-6 ${glassCardClasses} p-8`}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="h-8 w-52 animate-pulse rounded-full bg-white/50" />
        <div className="flex gap-3">
          <div className="h-10 w-28 animate-pulse rounded-full bg-white/50" />
          <div className="h-10 w-28 animate-pulse rounded-full bg-white/50" />
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-[1.55fr_0.85fr]">
        <div className="space-y-4">
          <div className="h-72 animate-pulse rounded-[24px] bg-white/50" />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="h-48 animate-pulse rounded-[20px] bg-white/50" />
            <div className="h-48 animate-pulse rounded-[20px] bg-white/50" />
          </div>
        </div>
        <div className="space-y-4">
          <div className="h-28 animate-pulse rounded-[24px] bg-white/50" />
          <div className="h-40 animate-pulse rounded-[24px] bg-white/50" />
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ label }) {
  return <p className="text-xs uppercase tracking-[0.3em] text-blue-700 font-semibold">{label}</p>;
}

function DataRow({ label, value, action }) {
  return (
    <div className="grid gap-1 rounded-[20px] bg-white/50 border border-white/40 shadow-sm px-5 py-4 text-sm text-slate-700 transition hover:bg-white/60">
      <span className="font-semibold text-slate-900">{label}</span>
      <div className="flex items-center justify-between gap-3">
        <span>{safe(value)}</span>
        {action}
      </div>
    </div>
  );
}

function HotelHeader({ hotel, averageRating, reviewCount }) {
  const location = [hotel.area, hotel.city, hotel.state, hotel.country].filter(Boolean).join(', ');
  return (
    <div className={`${glassCardClasses} p-6 overflow-hidden`}>
      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.8fr]">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-gradient-to-r from-amber-200 to-yellow-400 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-amber-900 shadow-sm">
              Premium
            </span>
            <span className="rounded-full bg-white/60 border border-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-slate-600 shadow-sm">
              {safe(hotel.brand)}
            </span>
          </div>
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/60 border border-white/80 shadow-sm px-3 py-2 text-sm font-semibold text-slate-800">
                <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                {safe(hotel.starRating)}
              </div>
              <span className="rounded-full bg-white/40 border border-white/50 px-3 py-2 text-sm font-semibold text-slate-700">{safe(hotel.category)}</span>
            </div>
            <div className="text-3xl font-bold text-slate-900">{safe(hotel.name)}</div>
            <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3 py-1.5 text-emerald-700 font-medium">
                <CheckCircle2 className="h-4 w-4" /> Verified
              </span>
              <span>{safe(hotel.popularFor)}</span>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[20px] bg-white/50 border border-white/40 shadow-sm px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Hotel ID</p>
              <p className="mt-2 text-sm leading-6 text-slate-800 font-medium">{safe(hotel.hotelId || hotel.id)}</p>
            </div>
            <div className="rounded-[20px] bg-white/50 border border-white/40 shadow-sm px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Status</p>
              <p className="mt-2 text-sm leading-6 text-slate-800 font-medium">{safe(hotel.status)}</p>
            </div>
          </div>
        </div>
        
        {/* Right side summary box */}
        <div className="space-y-4 rounded-[24px] bg-white/50 border border-white/60 p-6 text-slate-900 shadow-inner">
          <div className="inline-flex items-center gap-3 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/30">
            <Star className="h-5 w-5 fill-white" />
            {averageRating} / 5.0
          </div>
          <div className="rounded-[20px] bg-white/60 border border-white/80 shadow-sm px-5 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Review count</p>
            <p className="mt-2 text-4xl font-bold text-slate-900">{reviewCount}</p>
          </div>
          <div className="rounded-[20px] bg-white/40 border border-white/50 shadow-sm px-5 py-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Location</p>
            <p className="mt-2 text-sm leading-6 text-slate-800">{safe(location)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function HotelGallery({ images, thumbnail, mapImage }) {
  // 1. Manually flatten and extract every unique image URL safely
  const gallery = useMemo(() => {
    const uniqueUrls = new Set();

    // Add main thumbnail if it exists
    if (thumbnail) uniqueUrls.add(thumbnail);

    // Deeply parse the images prop (handles array of strings or array of objects)
    if (Array.isArray(images)) {
      images.forEach((item) => {
        if (typeof item === 'string' && item) {
          uniqueUrls.add(item);
        } else if (item && typeof item === 'object' && item.url) {
          uniqueUrls.add(item.url); // Common backend structure patch
        }
      });
    }

    // Add map image at the end if it exists
    if (mapImage) uniqueUrls.add(mapImage);

    return Array.from(uniqueUrls);
  }, [images, thumbnail, mapImage]);

  // Initialize preview state with the first valid image found
  const [preview, setPreview] = useState('');

  // Synchronize state correctly when data arrives from the backend
  useEffect(() => {
    if (gallery.length > 0) {
      setPreview((prev) => (gallery.includes(prev) ? prev : gallery[0]));
    }
  }, [gallery]);

  return (
    <div className={`${glassCardClasses || ''} space-y-4`}>
      <SectionTitle label="Gallery" />
      {gallery.length ? (
        <>
          {/* Main Large Display Image */}
          <div className="overflow-hidden rounded-[24px] bg-white/50 border border-white/60 shadow-sm">
            <img 
              src={preview || gallery[0]} 
              alt="Hotel preview" 
              className="h-[400px] w-full object-cover transition-all duration-300" 
            />
          </div>
          
          {/* Dynamic Grid Layout showing ALL backend images */}
          <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-3">
            {gallery.map((src, index) => (
              <button
                key={src + index}
                type="button"
                onClick={() => setPreview(src)}
                className={`overflow-hidden rounded-[16px] border-2 transition-all aspect-square ${
                  preview === src 
                    ? 'border-blue-500 shadow-md scale-105' 
                    : 'border-white/60 hover:border-blue-300'
                }`}
              >
                <img src={src} alt={`Thumbnail ${index + 1}`} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center gap-3 rounded-[24px] border-2 border-dashed border-white/60 bg-white/30 backdrop-blur-md p-16 text-center text-sm text-slate-600">
          {/* Fallback view if gallery is empty */}
          <div className="text-base font-medium">No hotel photos available</div>
        </div>
      )}
    </div>
  );
}
  

function HotelOverview({ hotel, priceLabel }) {
  const highlights = buildArray(hotel.popularFor);

  return (
    <div className={glassCardClasses}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <SectionTitle label="Hotel overview" />
          <h3 className="mt-2 text-2xl font-bold text-slate-900">{safe(hotel.name)}</h3>
        </div>
        <div className="rounded-full border border-blue-200/50 bg-blue-100/50 backdrop-blur-sm px-4 py-2 text-sm font-semibold text-blue-800 shadow-sm">
          {safe(hotel.category)}
        </div>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <DataRow label="Brand" value={hotel.brand} />
        <DataRow label="Category" value={hotel.category} />
        <DataRow label="Star rating" value={hotel.starRating} />
        <DataRow label="Hotel ID" value={hotel.hotelId || hotel.id} />
        <DataRow label="Status" value={hotel.status} />
        <DataRow label="Price" value={priceLabel} />
      </div>
      <div className="mt-6 rounded-[20px] bg-white/50 border border-white/40 shadow-sm p-6 text-sm leading-7 text-slate-700">
        <p className="font-bold text-slate-900 text-base">Description</p>
        <p className="mt-3">{safe(hotel.description)}</p>
      </div>
      {highlights.length > 0 && (
        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 mb-4">Property highlights</p>
          <div className="flex flex-wrap gap-3">
            {highlights.map((item, index) => (
              <span key={`${item}-${index}`} className="rounded-full border border-white/60 bg-white/50 px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm">
                {item}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function HotelLocation({ hotel }) {
  const coordinatesVisible = notEmpty(hotel.latitude) && notEmpty(hotel.longitude);

  return (
    <div className={glassCardClasses}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <SectionTitle label="Location information" />
          <h3 className="mt-2 text-2xl font-bold text-slate-900">Property location</h3>
        </div>
        {hotel.googleMapLink && (
          <a
            href={hotel.googleMapLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-blue-200/50 bg-blue-50/80 px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-white"
          >
            <MapPin className="h-4 w-4" />
            Open Google Map
          </a>
        )}
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <DataRow label="Address" value={hotel.address} />
        <DataRow label="Area" value={hotel.area} />
        <DataRow label="City" value={hotel.city} />
        <DataRow label="District" value={hotel.district} />
        <DataRow label="State" value={hotel.state} />
        <DataRow label="Country" value={hotel.country} />
        <DataRow label="Pincode" value={hotel.pincode} />
      </div>
      {coordinatesVisible && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <DataRow label="Latitude" value={hotel.latitude} />
          <DataRow label="Longitude" value={hotel.longitude} />
        </div>
      )}
    </div>
  );
}

function HotelContact({ hotel, onCopyContact }) {
  const hasContact = hotel.phone || hotel.alternatePhone || hotel.email || hotel.website;
  if (!hasContact) return null;

  return (
    <div className={glassCardClasses}>
      <div className="flex items-center justify-between">
        <div>
          <SectionTitle label="Contact information" />
          <h3 className="mt-2 text-2xl font-bold text-slate-900">Reach the property team</h3>
        </div>
        <button
          type="button"
          onClick={onCopyContact}
          className="inline-flex items-center justify-center rounded-full border border-white/80 bg-white/60 px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-white/80"
        >
          Copy contact
        </button>
      </div>
      <div className="mt-6 space-y-4">
        {hotel.phone && <DataRow label="Phone" value={hotel.phone} action={<a href={`tel:${hotel.phone}`} className="inline-flex items-center gap-1 rounded-full bg-blue-100/50 px-3 py-1 text-xs font-bold text-blue-700 hover:bg-blue-200/50"><Phone className="h-3 w-3"/> Call</a>} />}
        {hotel.alternatePhone && <DataRow label="Alternate phone" value={hotel.alternatePhone} action={<a href={`tel:${hotel.alternatePhone}`} className="inline-flex items-center gap-1 rounded-full bg-blue-100/50 px-3 py-1 text-xs font-bold text-blue-700 hover:bg-blue-200/50"><Phone className="h-3 w-3"/> Call</a>} />}
        {hotel.email && <DataRow label="Email" value={hotel.email} action={<a href={`mailto:${hotel.email}`} className="text-blue-600 font-semibold hover:underline">Email</a>} />}
        {hotel.website && <DataRow label="Website" value={hotel.website} action={<a href={hotel.website.startsWith('http') ? hotel.website : `https://${hotel.website}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-blue-600 font-semibold hover:underline"><ExternalLink className="h-3 w-3"/> Open</a>} />}
      </div>
    </div>
  );
}

function HotelStayInfo({ hotel }) {
  const hasStayInfo = hotel.checkIn || hotel.checkOut || hotel.pricePerNight || hotel.currency || hotel.popularFor;
  if (!hasStayInfo) return null;

  return (
    <div className={glassCardClasses}>
      <SectionTitle label="Stay information" />
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <DataRow label="Check in" value={hotel.checkIn} />
        <DataRow label="Check out" value={hotel.checkOut} />
        <DataRow label="Price per night" value={hotel.pricePerNight ? `${hotel.currency || ''} ${hotel.pricePerNight}`.trim() : 'Information not available'} />
        <DataRow label="Popular for" value={hotel.popularFor} />
      </div>
    </div>
  );
}

function HotelAmenities({ amenities }) {
  const list = buildArray(amenities);
  if (!list.length) return null;

  return (
    <div className={glassCardClasses}>
      <SectionTitle label="Amenities" />
      <h3 className="mt-2 text-2xl font-bold text-slate-900">Designed for every stay</h3>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {list.map((item) => (
          <div key={item} className="flex items-center gap-3 rounded-[20px] bg-white/50 border border-white/40 px-5 py-4 text-sm font-medium text-slate-800 shadow-sm transition hover:bg-white/70">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 drop-shadow-sm" />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function NearbyPlaces({ places, googleMapLink }) {
  const list = buildArray(places);
  if (!list.length) return null;

  return (
    <div className={glassCardClasses}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <SectionTitle label="Nearby places" />
          <h3 className="mt-2 text-2xl font-bold text-slate-900">Points of interest</h3>
        </div>
      </div>
      <div className="mt-6 grid gap-4">
        {list.map((item, index) => {
          const place = typeof item === 'string' ? item : item.name || 'Unknown place';
          const distance = typeof item === 'object' ? item.distance || 'Distance unavailable' : 'Distance unavailable';
          return (
            <div key={`${place}-${index}`} className="rounded-[20px] border border-white/60 bg-white/50 p-5 shadow-sm sm:flex sm:items-center sm:justify-between transition hover:bg-white/70">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-md shadow-blue-500/20">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-bold text-slate-900 text-base">{place}</p>
                  <p className="text-sm font-medium text-slate-600">{distance}</p>
                </div>
              </div>
              <a
                href={googleMapLink || '#'}
                target="_blank"
                rel="noreferrer"
                className={`mt-4 sm:mt-0 inline-flex rounded-full border px-5 py-2 text-sm font-bold shadow-sm transition hover:-translate-y-0.5 ${googleMapLink ? 'border-blue-200/50 bg-blue-50 text-blue-700 hover:bg-white' : 'cursor-not-allowed border-white/60 bg-white/40 text-slate-400'}`}
                aria-disabled={!googleMapLink}
              >
                Navigate
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ReviewSection({
  ratings,
  averageRating,
  reviewCount,
  onWriteReview,
}) {
  const REVIEWS_PER_PAGE = 5;

  const [currentPage, setCurrentPage] = useState(1);

  // Sort reviews by latest date
  const sortedRatings = ratings
    .slice()
    .sort(
      (a, b) =>
        new Date(b.date || b.createdAt || 0) -
        new Date(a.date || a.createdAt || 0)
    );

  // Pagination calculations
  const totalPages = Math.ceil(
    sortedRatings.length / REVIEWS_PER_PAGE
  );

  const startIndex = (currentPage - 1) * REVIEWS_PER_PAGE;

  const currentReviews = sortedRatings.slice(
    startIndex,
    startIndex + REVIEWS_PER_PAGE
  );
   const getPageNumbers = () => {
  const pages = [];

  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
  } else {
    pages.push(1);

    if (currentPage > 3) {
      pages.push("...");
    }

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (currentPage < totalPages - 2) {
      pages.push("...");
    }

    pages.push(totalPages);
  }

  return pages;
};
  return (
    <div className={glassCardClasses}>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <SectionTitle label="Guest reviews" />
          <h3 className="mt-2 text-2xl font-bold text-slate-900">
            Recent guest feedback
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/80 bg-white/60 px-5 py-2.5 text-sm font-bold text-slate-800 shadow-sm">
            <span className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
              {averageRating}
            </span>

            <span className="text-slate-400">|</span>

            <span>{reviewCount} reviews</span>
          </div>

          <button
            type="button"
            onClick={onWriteReview}
            className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-500/30 transition hover:-translate-y-0.5 hover:bg-blue-700"
          >
            Add Review
          </button>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-8 space-y-4">
        {currentReviews.length ? (
          currentReviews.map((rating) => {
            const feedback =
              rating.feedback ||
              rating.description ||
              rating.comment ||
              rating.review ||
              "No comments provided.";

            const title = rating.title || "";

            let author =
              rating.userName ||
              rating.user?.email ||
              rating.user?.name;

            if (!author) {
              author = rating.userId
                ? `User ${rating.userId.substring(0, 5)}...`
                : "Guest reviewer";
            }

            const created =
              rating.reviewDate ||
              rating.date ||
              rating.createdAt;

            let formattedDate = "Date unavailable";

            if (created) {
              try {
                const dateObj = new Date(created);

                if (!isNaN(dateObj.getTime())) {
                  formattedDate = dateObj.toLocaleDateString(
                    "en-US",
                    {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    }
                  );
                }
              } catch {
                formattedDate = "Date unavailable";
              }
            }

            return (
              <div
                key={rating.ratingId || rating.id}
                className="rounded-[24px] border border-white/60 bg-white/50 p-6 shadow-sm transition hover:bg-white/70"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-100 to-blue-200 text-lg font-bold text-blue-800 shadow-inner">
                      {author.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <p className="font-bold text-slate-900">
                        {author}
                      </p>

                      <p className="text-sm font-medium text-slate-500">
                        {formattedDate}
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/80 px-3 py-1.5 text-sm font-bold text-slate-800 shadow-sm">
                    <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                    {rating.rating ?? rating.stars ?? "—"}
                  </div>
                </div>

                {title && (
                  <p className="mt-4 font-bold text-slate-900">
                    {title}
                  </p>
                )}

                <p className="mt-3 text-sm leading-7 text-slate-700">
                  {feedback}
                </p>
              </div>
            );
          })
        ) : (
          <div className="rounded-[24px] border-2 border-dashed border-white/60 bg-white/30 p-12 text-center text-slate-600 backdrop-blur-md">
            No guest reviews available.
          </div>
        )}
      </div>

      {/* Pagination */}
    {/* Pagination */}
{totalPages > 1 && (
  <div className="mt-10 flex items-center justify-center gap-2">

    {/* Previous */}
    <button
      disabled={currentPage === 1}
      onClick={() => setCurrentPage((p) => p - 1)}
      className="rounded-xl border border-slate-300 bg-white px-5 py-2 font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
    >
      Previous
    </button>

    {/* Page Numbers */}
    {getPageNumbers().map((page, index) =>
      page === "..." ? (
        <span
          key={index}
          className="px-2 text-lg font-bold text-slate-500"
        >
          ...
        </span>
      ) : (
        <button
          key={page}
          onClick={() => setCurrentPage(page)}
          className={`h-11 w-11 rounded-xl font-semibold transition-all ${
            currentPage === page
              ? "bg-blue-600 text-white shadow-lg shadow-blue-300"
              : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
          }`}
        >
          {page}
        </button>
      )
    )}

    {/* Next */}
    <button
      disabled={currentPage === totalPages}
      onClick={() => setCurrentPage((p) => p + 1)}
      className="rounded-xl border border-slate-300 bg-white px-5 py-2 font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
    >
      Next
    </button>

  </div>
)}
    </div>
  );
}


function TravelerPhotos({ ratings }) {

  const photos = ratings.filter(r => r.imageUrl);

  if (photos.length === 0) return null;

  return (

    <div className={glassCardClasses}>

      <SectionTitle label="Traveler Photos" />

      <h3 className="mt-2 text-2xl font-bold text-slate-900">
        Photos shared by guests
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        Images uploaded by travelers during their stay.
      </p>

      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">

        {photos.map((photo) => (

          <div
            key={photo.ratingId}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >

            <a
    href={photo.imageUrl}
    target="_blank"
    rel="noopener noreferrer"
>
    <img
        src={photo.imageUrl}
        alt="Traveler"
        className="h-48 w-full object-cover transition duration-300 group-hover:scale-110"
    />
</a>

          </div>

        ))}

      </div>

    </div>

  );

}



function HotelSidebar({ hotel, averageRating, reviewCount, priceLabel, onCopyLink, onWishlistToggle, wishlistAdded }) {
  return (
    <aside className="space-y-6">
      <div className="sticky top-24 space-y-6">
        <div className={glassCardClasses}>
          <div className="flex items-center justify-between gap-4">
            <div>
              <SectionTitle label="Hotel sidebar" />
              <h3 className="mt-2 text-2xl font-bold text-slate-900">Quick details</h3>
            </div>
            <span className="rounded-full border border-blue-200/50 bg-blue-100/50 backdrop-blur-sm px-4 py-2 text-sm font-bold text-blue-800 shadow-sm">
              {safe(hotel.status)}
            </span>
          </div>
          <div className="mt-6 space-y-4 text-sm text-slate-700">
            <DataRow label="Average rating" value={`${averageRating} / 5`} />
            <DataRow label="Hotel ID" value={hotel.hotelId || hotel.id} />
            <DataRow label="Category" value={hotel.category} />
            <DataRow label="Brand" value={hotel.brand} />
            <DataRow label="Price" value={priceLabel} />
            <DataRow label="Check in" value={hotel.checkIn} />
            <DataRow label="Check out" value={hotel.checkOut} />
          </div>
          <div className="mt-8 grid gap-3">
            <button
              type="button"
              onClick={onCopyLink}
              className="inline-flex items-center justify-center rounded-full border border-white/80 bg-white/60 px-5 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-white/80 hover:text-blue-700"
            >
              <Share2 className="mr-2 h-4 w-4" /> Copy link
            </button>
            <button
              type="button"
              onClick={onWishlistToggle}
              className={`inline-flex items-center justify-center rounded-full border px-5 py-3 text-sm font-bold shadow-sm transition hover:-translate-y-0.5 ${
                wishlistAdded 
                  ? 'border-blue-300 bg-blue-500 text-white shadow-blue-500/30' 
                  : 'border-white/80 bg-white/60 text-slate-700 hover:bg-white/80 hover:text-blue-700'
              }`}
            >
              <Heart className={`mr-2 h-4 w-4 ${wishlistAdded ? 'fill-current' : ''}`} /> 
              {wishlistAdded ? 'Saved to wishlist' : 'Save to wishlist'}
            </button>
          </div>
        </div>
        
        <div className={glassCardClasses}>
          <SectionTitle label="Quick contact" />
          <div className="mt-4 space-y-3">
            <DataRow label="Phone" value={hotel.phone} />
            <DataRow label="Email" value={hotel.email} />
            <DataRow label="Website" value={hotel.website} />
          </div>
        </div>
      </div>
    </aside>
  );
}

function FooterInfo({ hotel }) {
  return (
    <div className={glassCardClasses}>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-[20px] bg-white/50 border border-white/40 p-5 shadow-inner">
          <SectionTitle label="Property information" />
          <p className="mt-3 text-sm leading-6 text-slate-700 font-medium">Hotel code: {safe(hotel.hotelId || hotel.id)}</p>
          <p className="mt-2 text-sm leading-6 text-slate-700 font-medium">Status: {safe(hotel.status)}</p>
          <p className="mt-2 text-sm leading-6 text-slate-500">Last updated: Information not available</p>
        </div>
        <div className="rounded-[20px] bg-white/50 border border-white/40 p-5 shadow-inner">
          <SectionTitle label="Data source" />
          <p className="mt-3 text-sm leading-6 text-slate-700 font-medium">Hotel official webpages</p>
          <p className="mt-2 text-sm leading-6 text-slate-500">Provided by Hotel official pages</p>
        </div>
      </div>
    </div>
  );
}