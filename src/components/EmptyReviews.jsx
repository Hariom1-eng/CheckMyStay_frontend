import React from 'react';
import { MessageSquarePlus } from 'lucide-react';

export default function EmptyReviews({ onWriteReview }) {
  return (
    <div className="rounded-[32px] border border-dashed border-slate-300 bg-slate-50/80 px-6 py-12 text-center shadow-[0_16px_40px_rgba(15,23,42,0.04)]">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-600">
        <MessageSquarePlus className="h-8 w-8" />
      </div>
      <h3 className="mt-5 text-2xl font-semibold text-slate-900">No reviews yet</h3>
      <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-600">Be the first to share a thoughtful review and help other travelers make more confident choices.</p>
      <button
        onClick={onWriteReview}
        className="mt-6 inline-flex items-center rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-700"
      >
        Be the first to review
      </button>
    </div>
  );
}
