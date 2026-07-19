import React from 'react';
import { CalendarDays, Edit2, Trash2, UserCircle2 } from 'lucide-react';
import RatingStars from './RatingStars';

export default function ReviewCard({ review, hotel, onEdit, onDelete }) {
  const createdAt = review.reviewDate
  ? new Date(review.reviewDate).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  : "No Date";

  return (
    <div className="soft-card rounded-[18px] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(15,23,42,0.10)]">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <UserCircle2 className="h-6 w-6" />
          </div>
          <div>
            <div className="text-base font-semibold text-slate-900">Current User</div>
            <div className="mt-1 text-sm text-slate-500">{hotel?.name || 'Unknown hotel'}</div>
          </div>
        </div>

        <div className="flex flex-col items-start gap-2 text-sm text-slate-500 sm:items-end">
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700">
            <CalendarDays className="h-4 w-4" />
            {createdAt}
          </div>
          <RatingStars value={review.rating} />
        </div>
      </div>

      <p className="mt-4 text-lg font-bold text-slate-900 leading-7">{review.title}</p>
      <p className="mt-2 text-slate-500 leading-6">{review.description}</p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onEdit(review)}
          className="inline-flex items-center gap-2 rounded-3xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-all duration-300 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
        >
          <Edit2 className="h-4 w-4" />
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(review)}
          className="inline-flex items-center gap-2 rounded-3xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-all duration-300 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
        >
          <Trash2 className="h-4 w-4" />
          Delete
        </button>
      </div>
    </div>
  );
}
