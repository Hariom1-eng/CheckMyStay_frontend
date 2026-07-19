import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Search, Star } from 'lucide-react';
import { getHotels } from '../api/hotelService';
import { createReview, deleteReview, getReviews, updateReview } from '../services/reviewService';
import { useToast } from '../contexts/ToastContext';
import ReviewCard from '../components/ReviewCard';
import ReviewModal from '../components/ReviewModal';
import ConfirmationDialog from '../components/ConfirmationDialog';

const filters = [
  { value: 'all', label: 'All' },
  { value: '10', label: '10★' },
  { value: '9', label: '9★' },
  { value: '8', label: '8★' },
  { value: '7', label: '7★' },
  { value: '6', label: '6★' },
  { value: '5', label: '5★' },
  { value: '4', label: '4★' },
  { value: '3', label: '3★' },
  { value: '2', label: '2★' },
  { value: '1', label: '1★' },
];

export default function Reviews() {
  const [hotels, setHotels] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { showToast } = useToast();

  const loadData = () => {
    setReviews(getReviews());
  };

  useEffect(() => {
    let canceled = false;
    const load = async () => {
      const hotelList = await getHotels();
      if (!canceled) setHotels(hotelList);
    };
    load();
    loadData();
    return () => {
      canceled = true;
    };
  }, []);

  const reviewsWithHotel = useMemo(
    () =>
      reviews
        .map((review) => ({
          ...review,
          hotel: hotels.find((hotel) => hotel.id === review.hotelId) || null,
        }))
        .filter((review) => {
          const searchValue = search.toLowerCase();
          const hotelMatches = review.hotel?.name.toLowerCase().includes(searchValue);
          const feedbackMatches = review.feedback.toLowerCase().includes(searchValue);
          const passesSearch = searchValue ? hotelMatches || feedbackMatches : true;
          const passesFilter = filter === 'all' ? true : Number(review.rating) === Number(filter);
          return passesSearch && passesFilter;
        })
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [filters, filter, hotels, reviews, search]
  );

  const totalReviews = reviews.length;
  const averageRating = useMemo(() => {
    if (!reviews.length) return 0;
    return reviews.reduce((sum, review) => sum + Number(review.rating), 0) / reviews.length;
  }, [reviews]);

  const openAddModal = () => {
    setEditingReview(null);
    setModalOpen(true);
  };

  const handleReviewSubmit = (payload) => {
    if (editingReview) {
      updateReview({ ...editingReview, ...payload });
      showToast('Review updated successfully');
    } else {
      createReview(payload);
      showToast('Review added successfully');
    }
    setModalOpen(false);
    loadData();
  };

  const handleEdit = (review) => {
    setEditingReview(review);
    setModalOpen(true);
  };

  const handleDelete = (review) => {
    setDeleteTarget(review);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    deleteReview(deleteTarget.id);
    showToast('Review deleted successfully');
    setDeleteTarget(null);
    loadData();
  };

  return (
    <div className="space-y-6">
      <div className="soft-card rounded-3xl p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Reviews</h1>
            <p className="mt-2 text-sm text-slate-500">Manage guest feedback with the same premium card style and smooth interactions.</p>
          </div>
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-2 rounded-3xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Add Review
          </button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <div className="space-y-4">
          <div className="soft-card rounded-[18px] p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-sm font-medium uppercase tracking-[0.18em] text-slate-500">Overview</div>
                <div className="mt-4 flex flex-wrap gap-4">
                  <div className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3">
                    <div className="text-sm text-slate-500">Total reviews</div>
                    <div className="mt-2 text-2xl font-semibold text-slate-900">{totalReviews}</div>
                  </div>
                  <div className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3">
                    <div className="text-sm text-slate-500">Average rating</div>
                    <div className="mt-2 text-2xl font-semibold text-slate-900">{averageRating.toFixed(1)}/10</div>
                  </div>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="relative block">
                  <span className="sr-only">Search reviews</span>
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search hotel or feedback"
                    className="soft-input w-full rounded-3xl border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />
                </label>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="soft-input w-full rounded-3xl border-slate-200 bg-white py-3 px-4 text-sm text-slate-700 outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                >
                  {filters.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {reviewsWithHotel.length === 0 ? (
            <div className="soft-card rounded-[18px] border border-dashed border-slate-200 bg-white p-8 text-center shadow-[0_4px_12px_rgba(15,23,42,0.06)]">
              <p className="text-base font-medium text-slate-900">No reviews match your search.</p>
              <p className="mt-2 text-sm text-slate-500">Add a review to see it appear here instantly.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {reviewsWithHotel.map((review) => (
                <ReviewCard
                  key={review.id}
                  review={review}
                  hotel={review.hotel}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <ReviewModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleReviewSubmit}
        existingReview={editingReview}
      />
      <ConfirmationDialog
        open={Boolean(deleteTarget)}
        title="Delete review"
        message="Are you sure you want to delete this review? This action cannot be undone."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
