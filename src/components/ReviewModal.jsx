import React, { useState } from 'react';
import { X, Star, Camera, Image as ImageIcon } from 'lucide-react'; // Added ImageIcon
import { useUser } from '../contexts/UserContext';
import { createRating } from '../api/ratingService';

export default function ReviewModal({ hotel, onClose, onReviewSubmitted }) {
  const { user } = useUser();
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState('');
  const [image, setImage] = useState(null); // New state for the optional image
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!hotel) return null;

  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
        setError("Image size should be less than 5MB");
        return;
    }

    setImage(file);      // Store the File directly
    setError("");
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!feedback.trim()) {
      setError('Please write your review');
      return;
    }

    if (feedback.trim().length < 10) {
      setError('Review must be at least 10 characters long');
      return;
    }

    if (!user?.id) {
      setError('User not logged in. Please log in and try again.');
      return;
    }

    if (!hotel?.id) {
      setError('Hotel information is missing. Please select a hotel again.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const formData = new FormData();

formData.append("userId", user.id);
formData.append("hotelId", hotel.id);
formData.append("rating", rating);
formData.append("title", feedback.substring(0, 50));
formData.append("feedback", feedback);

if (image) {
    formData.append("image", image);
}

const response = await createRating(formData);
      console.log('Review submitted successfully:', response);
      
      setFeedback('');
      setRating(5);
      setImage(''); // Reset image on success
      onReviewSubmitted(response);
    } catch (err) {
      console.error('Failed to submit review:', err);
      const errorMsg = err.response?.data?.message || err.message || 'Failed to submit review. Please try again.';
      setError(errorMsg);
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-2xl rounded-3xl bg-white shadow-lg overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 bg-slate-50">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-blue-600">
              Write Review
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-slate-900">
              Share your experience
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-slate-100 transition-colors"
          >
            <X className="h-5 w-5 text-slate-600" />
          </button>
        </div>

        {/* Hotel Info */}
        <div className="p-6 border-b border-slate-200 bg-blue-50">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-blue-600 mb-2">
            Reviewing
          </p>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                {hotel.name}
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                {[hotel.area, hotel.city, hotel.state]
                  .filter(Boolean)
                  .join(', ')}
              </p>
            </div>
            {hotel.starRating && (
              <div className="flex gap-1">
                {Array(hotel.starRating)
                  .fill(null)
                  .map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
              </div>
            )}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Rating */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Your Rating
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="transition-transform hover:scale-110 active:scale-95"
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
            <p className="mt-2 text-sm text-slate-600">
              {rating === 1 && 'Poor'}
              {rating === 2 && 'Fair'}
              {rating === 3 && 'Good'}
              {rating === 4 && 'Very Good'}
              {rating === 5 && 'Excellent'}
            </p>
          </div>

          {/* Review Text */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Your Review
            </label>
            <textarea
              value={feedback}
              onChange={(e) => {
                setFeedback(e.target.value);
                setError('');
              }}
              placeholder="Share your honest experience... (minimum 10 characters)"
              rows={6}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
            <p className="mt-2 text-xs text-slate-500">
              {feedback.length} characters
            </p>
          </div>

          {/* Optional Image Upload */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Add a Photo (Optional)
            </label>
            {image ? (
              <div className="relative inline-block">
                {image  && (
                <img 
                  src={URL.createObjectURL(image)}
                 alt="preview"
                 className="h-24 w-24 object-cover rounded-lg border"
                />
                )}
                <button
                  type="button"
                  onClick={() => setImage(null)}
                  className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow-md border border-slate-200 hover:bg-slate-50 transition-colors"
                >
                  <X className="h-4 w-4 text-slate-600" />
                </button>
              </div>
            ) : (
              <div className="flex gap-3">
                {/* Gallery Upload Button */}
                <label className="cursor-pointer inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors">
                  <ImageIcon className="h-4 w-4" />
                  Upload Photo
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </label>

                {/* Camera Capture Button */}
                <label className="cursor-pointer inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors">
                  <Camera className="h-4 w-4" />
                  Take Photo
                  <input
                    type="file"
                    accept="image/*"
                    capture="environment"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </label>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 justify-end border-t border-slate-200 pt-6">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-6 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !feedback.trim()}
              className="rounded-lg px-6 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Submitting...
                </>
              ) : (
                'Submit Review'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}