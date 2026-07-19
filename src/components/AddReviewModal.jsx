import React, { useState, useMemo, useEffect } from 'react';
import { X, Star, Search } from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { createRating } from '../api/ratingService';
import { getHotels } from '../api/hotelService';

export default function AddReviewModal({ hotels: propHotels, onClose, onReviewAdded }) {
  const { user } = useUser();
  const [step, setStep] = useState('select'); // select, newHotel, review
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [hotels, setHotels] = useState(propHotels || []);
  const [loadingHotels, setLoadingHotels] = useState(false);
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch hotels from backend on modal open
  useEffect(() => {
    const fetchHotels = async () => {
      if (propHotels && propHotels.length > 0) {
        setHotels(propHotels);
        return;
      }

      try {
        setLoadingHotels(true);
        const hotelsData = await getHotels();
        setHotels(Array.isArray(hotelsData) ? hotelsData : []);
      } catch (err) {
        console.error('Failed to fetch hotels:', err);
        setError('Failed to load hotels');
      } finally {
        setLoadingHotels(false);
      }
    };

    fetchHotels();
  }, [propHotels]);
  const [selectedAmenities, setSelectedAmenities] = useState([]);

  // New Hotel Form State
  const [hotelData, setHotelData] = useState({
    name: '',
    brand: '',
    category: '5-star',
    starRating: 5,
    description: '',
    address: '',
    area: '',
    city: '',
    district: '',
    state: '',
    country: '',
    pincode: '',
    latitude: '',
    longitude: '',
    phone: '',
    alternatePhone: '',
    email: '',
    website: '',
    checkIn: '14:00',
    checkOut: '11:00',
    pricePerNight: '',
    currency: 'USD',
    amenities: [],
    thumbnail: '',
    mapImage: '',
    googleMapLink: '',
    popularFor: '',
    status: 'ACTIVE'
  });

  const amenityOptions = [
    'WiFi', 'Pool', 'Gym', 'Spa', 'Parking', 'Restaurant',
    'Bar', 'Conference Hall', 'Room Service', 'Air Conditioning',
    'Elevator', 'Reception 24/7', 'Laundry Service', 'Pet Friendly'
  ];

  const filteredHotels = useMemo(() => {
    if (!searchTerm.trim()) return hotels;
    
    const term = searchTerm.toLowerCase().trim();
    return hotels.filter(hotel => {
      // Search in multiple fields
      const name = (hotel.name || '').toLowerCase();
      const city = (hotel.city || '').toLowerCase();
      const area = (hotel.area || '').toLowerCase();
      const district = (hotel.district || '').toLowerCase();
      const state = (hotel.state || '').toLowerCase();
      const brand = (hotel.brand || '').toLowerCase();
      
      return (
        name.includes(term) ||
        city.includes(term) ||
        area.includes(term) ||
        district.includes(term) ||
        state.includes(term) ||
        brand.includes(term)
      );
    });
  }, [hotels, searchTerm]);

  const handleSelectHotel = () => {
    if (!selectedHotel) {
      setError('Please select a hotel');
      return;
    }
    setError('');
    setStep('review');
  };

  const handleCreateHotel = () => {
    if (!hotelData.name.trim()) {
      setError('Please enter hotel name');
      return;
    }
    if (!hotelData.city.trim()) {
      setError('Please enter city');
      return;
    }
    setError('');
    setStep('review');
  };

  const handleHotelDataChange = (field, value) => {
    setHotelData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const toggleAmenity = (amenity) => {
    setHotelData(prev => {
      const amenities = prev.amenities || [];
      if (amenities.includes(amenity)) {
        return {
          ...prev,
          amenities: amenities.filter(a => a !== amenity)
        };
      } else {
        return {
          ...prev,
          amenities: [...amenities, amenity]
        };
      }
    });
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError('Please enter a review title');
      return;
    }
    if (!description.trim()) {
      setError('Please enter a review description');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const reviewPayload = {
        hotelId: selectedHotel,
        userId: user?.id,
        rating: rating,
        title: title,
        description: description,
        feedback: description,
        hotelData: step === 'newHotel' ? hotelData : null
      };

      const response = await createRating(reviewPayload);
      onReviewAdded(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[24px] bg-white p-6 shadow-lg">
        <div className="flex items-center justify-between mb-6 sticky top-0 bg-white">
          <h2 className="text-2xl font-semibold text-slate-900">
            {step === 'select' && 'Select Hotel'}
            {step === 'newHotel' && 'Create New Hotel'}
            {step === 'review' && 'Write Your Review'}
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-slate-100 transition-colors"
          >
            <X className="h-5 w-5 text-slate-600" />
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Step 1: Select Hotel */}
        {step === 'select' && (
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search hotels by name, city, brand, area..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="border border-slate-200 rounded-lg max-h-64 overflow-y-auto">
              {loadingHotels ? (
                <div className="p-4 text-center text-slate-500">
                  <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                  <p className="mt-2">Loading hotels...</p>
                </div>
              ) : filteredHotels.length > 0 ? (
                filteredHotels.map(hotel => (
                  <div
                    key={hotel.id}
                    onClick={() => {
                      setSelectedHotel(hotel.id);
                      setError('');
                    }}
                    className={`p-4 border-b cursor-pointer hover:bg-slate-50 transition-colors ${
                      selectedHotel === hotel.id ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-slate-900">{hotel.name}</p>
                        {hotel.brand && (
                          <p className="text-xs text-slate-500">{hotel.brand}</p>
                        )}
                        <p className="text-sm text-slate-600 mt-1">
                          {[hotel.area, hotel.city, hotel.state].filter(Boolean).join(', ')}
                        </p>
                        {hotel.phone && (
                          <p className="text-xs text-slate-500 mt-1">📞 {hotel.phone}</p>
                        )}
                      </div>
                      {hotel.starRating && (
                        <div className="text-right">
                          <div className="flex items-center gap-1">
                            {Array(hotel.starRating).fill('⭐').join('')}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-4 text-center text-slate-500">
                  {hotels.length === 0 ? 'No hotels available' : 'No hotels found matching your search'}
                </div>
              )}
            </div>

            <button
              onClick={() => setStep('newHotel')}
              className="w-full text-center text-sm font-medium text-blue-600 hover:text-blue-700 py-2 px-4 rounded-lg border border-blue-200 hover:bg-blue-50 transition-colors"
            >
              Can't find your hotel? Create a new one
            </button>

            <div className="flex gap-3 justify-end pt-4">
              <button
                onClick={onClose}
                className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSelectHotel}
                className="rounded-lg px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors disabled:opacity-50"
                disabled={!selectedHotel}
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Create New Hotel */}
        {step === 'newHotel' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {/* Hotel Name */}
              <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Hotel Name *
                </label>
                <input
                  type="text"
                  value={hotelData.name}
                  onChange={(e) => handleHotelDataChange('name', e.target.value)}
                  placeholder="Enter hotel name"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Brand and Category */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Brand
                </label>
                <input
                  type="text"
                  value={hotelData.brand}
                  onChange={(e) => handleHotelDataChange('brand', e.target.value)}
                  placeholder="e.g., Marriott"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Category
                </label>
                <select
                  value={hotelData.category}
                  onChange={(e) => handleHotelDataChange('category', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="1-star">1 Star</option>
                  <option value="2-star">2 Star</option>
                  <option value="3-star">3 Star</option>
                  <option value="4-star">4 Star</option>
                  <option value="5-star">5 Star</option>
                </select>
              </div>

              {/* Star Rating */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Star Rating
                </label>
                <select
                  type="number"
                  value={hotelData.starRating}
                  onChange={(e) => handleHotelDataChange('starRating', parseInt(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>

              {/* Description */}
              <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  value={hotelData.description}
                  onChange={(e) => handleHotelDataChange('description', e.target.value)}
                  placeholder="Hotel description"
                  rows={3}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Location Fields */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Address *
                </label>
                <input
                  type="text"
                  value={hotelData.address}
                  onChange={(e) => handleHotelDataChange('address', e.target.value)}
                  placeholder="Street address"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Area
                </label>
                <input
                  type="text"
                  value={hotelData.area}
                  onChange={(e) => handleHotelDataChange('area', e.target.value)}
                  placeholder="Area/Locality"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  City *
                </label>
                <input
                  type="text"
                  value={hotelData.city}
                  onChange={(e) => handleHotelDataChange('city', e.target.value)}
                  placeholder="City"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  District
                </label>
                <input
                  type="text"
                  value={hotelData.district}
                  onChange={(e) => handleHotelDataChange('district', e.target.value)}
                  placeholder="District"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  State
                </label>
                <input
                  type="text"
                  value={hotelData.state}
                  onChange={(e) => handleHotelDataChange('state', e.target.value)}
                  placeholder="State"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Country
                </label>
                <input
                  type="text"
                  value={hotelData.country}
                  onChange={(e) => handleHotelDataChange('country', e.target.value)}
                  placeholder="Country"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Pincode
                </label>
                <input
                  type="text"
                  value={hotelData.pincode}
                  onChange={(e) => handleHotelDataChange('pincode', e.target.value)}
                  placeholder="Postal code"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Contact Fields */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Phone
                </label>
                <input
                  type="tel"
                  value={hotelData.phone}
                  onChange={(e) => handleHotelDataChange('phone', e.target.value)}
                  placeholder="Phone number"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Alternate Phone
                </label>
                <input
                  type="tel"
                  value={hotelData.alternatePhone}
                  onChange={(e) => handleHotelDataChange('alternatePhone', e.target.value)}
                  placeholder="Alternate phone"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={hotelData.email}
                  onChange={(e) => handleHotelDataChange('email', e.target.value)}
                  placeholder="Email address"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Website
                </label>
                <input
                  type="url"
                  value={hotelData.website}
                  onChange={(e) => handleHotelDataChange('website', e.target.value)}
                  placeholder="https://example.com"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Coordinates */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Latitude
                </label>
                <input
                  type="text"
                  value={hotelData.latitude}
                  onChange={(e) => handleHotelDataChange('latitude', e.target.value)}
                  placeholder="Latitude"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Longitude
                </label>
                <input
                  type="text"
                  value={hotelData.longitude}
                  onChange={(e) => handleHotelDataChange('longitude', e.target.value)}
                  placeholder="Longitude"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Check-in/Check-out */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Check-in Time
                </label>
                <input
                  type="time"
                  value={hotelData.checkIn}
                  onChange={(e) => handleHotelDataChange('checkIn', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Check-out Time
                </label>
                <input
                  type="time"
                  value={hotelData.checkOut}
                  onChange={(e) => handleHotelDataChange('checkOut', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Price Per Night
                </label>
                <input
                  type="number"
                  value={hotelData.pricePerNight}
                  onChange={(e) => handleHotelDataChange('pricePerNight', e.target.value)}
                  placeholder="0.00"
                  step="0.01"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Currency
                </label>
                <select
                  value={hotelData.currency}
                  onChange={(e) => handleHotelDataChange('currency', e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="INR">INR</option>
                  <option value="GBP">GBP</option>
                </select>
              </div>

              {/* Additional Info */}
              <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Popular For
                </label>
                <input
                  type="text"
                  value={hotelData.popularFor}
                  onChange={(e) => handleHotelDataChange('popularFor', e.target.value)}
                  placeholder="e.g., Family vacations, Business travel"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Amenities */}
              <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Amenities
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {amenityOptions.map(amenity => (
                    <label key={amenity} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={hotelData.amenities?.includes(amenity) || false}
                        onChange={() => toggleAmenity(amenity)}
                        className="rounded"
                      />
                      <span className="text-sm text-slate-700">{amenity}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 justify-end pt-4 sticky bottom-0 bg-white">
              <button
                onClick={() => setStep('select')}
                className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleCreateHotel}
                className="rounded-lg px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors"
              >
                Continue to Review
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Write Review */}
        {step === 'review' && (
          <form onSubmit={handleSubmitReview} className="space-y-4">
            <div className="bg-slate-50 p-3 rounded-lg">
              <p className="text-xs font-medium text-slate-600">REVIEWING</p>
              <p className="text-sm font-semibold text-slate-900 mt-1">
                {selectedHotel && hotels.find(h => h.id === selectedHotel)?.name}
                {!selectedHotel && hotelData.name}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Rating
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="transition-colors"
                  >
                    <Star
                      className={`h-8 w-8 ${
                        star <= rating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Review Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Great stay with excellent service"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Review Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Share your experience..."
                rows={5}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex gap-3 justify-end pt-4">
              <button
                type="button"
                onClick={() => setStep('select')}
                className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={loading}
                className="rounded-lg px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {loading ? 'Submitting...' : 'Submit Review'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
