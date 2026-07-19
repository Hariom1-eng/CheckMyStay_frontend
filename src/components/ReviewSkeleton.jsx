import React from 'react';

export default function ReviewSkeleton() {
  return (
    <div className="space-y-4 rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_36px_rgba(15,23,42,0.06)] sm:p-6">
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 animate-pulse rounded-full bg-slate-200" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-32 animate-pulse rounded-full bg-slate-200" />
          <div className="h-3 w-24 animate-pulse rounded-full bg-slate-200" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-4 w-full animate-pulse rounded-full bg-slate-200" />
        <div className="h-4 w-5/6 animate-pulse rounded-full bg-slate-200" />
        <div className="h-4 w-4/6 animate-pulse rounded-full bg-slate-200" />
      </div>
      <div className="h-20 animate-pulse rounded-[24px] bg-slate-100" />
    </div>
  );
}
