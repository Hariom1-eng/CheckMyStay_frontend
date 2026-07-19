import { ratings as initialRatings } from '../data/mockData';

const STORAGE_KEY = 'reviews';

const readReviews = () => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
};

const writeReviews = (reviews) => {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
};

const normalizeReview = (review) => ({
  id: review.id,
  hotelId: review.hotelId,
  rating: Number(review.stars ?? review.rating ?? 0),
  feedback: review.comment ?? review.feedback ?? review.title ?? '',
  userId: review.userId ?? 'u_current',
  createdAt: review.date ?? review.createdAt ?? new Date().toISOString(),
});

const seedInitialReviews = () => {
  const seed = initialRatings.map(normalizeReview);
  writeReviews(seed);
  return seed;
};

export const getReviews = () => {
  const stored = readReviews();
  if (!stored.length) {
    return seedInitialReviews();
  }
  return stored;
};

export const getReviewsByHotelId = (hotelId) => getReviews().filter((review) => review.hotelId === hotelId);

export const createReview = ({ hotelId, rating, feedback, userId = 'u_current' }) => {
  const current = getReviews();
  const review = {
    id: `review_${Date.now()}`,
    hotelId,
    rating: Number(rating),
    feedback,
    userId,
    createdAt: new Date().toISOString(),
  };
  const updated = [review, ...current];
  writeReviews(updated);
  return review;
};

export const updateReview = (updatedReview) => {
  const current = getReviews();
  const next = current.map((review) => (review.id === updatedReview.id ? { ...review, ...updatedReview } : review));
  writeReviews(next);
  return next;
};

export const deleteReview = (reviewId) => {
  const next = getReviews().filter((review) => review.id !== reviewId);
  writeReviews(next);
  return next;
};

// TODO: Replace localStorage with backend reviews API when the service is available.
