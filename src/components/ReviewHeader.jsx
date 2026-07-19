import React from 'react';
import { MessageSquareQuote } from 'lucide-react';

export default function ReviewHeader({ count }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Guest reviews</p>
        <h2 className="mt-2 text-2xl font-semibold text-slate-900">What travelers are saying</h2>
      </div>
      <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700">
        <MessageSquareQuote className="h-4 w-4 text-blue-600" /> {count} reviews shown
      </div>
    </div>
  );
}
