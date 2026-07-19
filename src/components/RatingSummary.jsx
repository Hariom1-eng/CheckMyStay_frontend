import React from 'react';
import { MessageSquareQuote, Sparkles, Star, TrendingUp } from 'lucide-react';

export default function RatingSummary({ hotel, reviewCount }) {
  const stats = [
    { label: 'Average rating', value: hotel.averageRating, icon: <Star className="h-4 w-4" /> },
    { label: 'Verified reviews', value: hotel.verified, icon: <Sparkles className="h-4 w-4" /> },
    { label: 'Total reviews', value: reviewCount, icon: <MessageSquareQuote className="h-4 w-4" /> },
    { label: 'Users Choices', value: `${hotel.recommendation}%`, icon: <TrendingUp className="h-4 w-4" /> },
  ];

  return (
    <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => (
        <div key={item.label} className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
            <span className="rounded-full bg-blue-50 p-2 text-blue-600">{item.icon}</span>
            {item.label}
          </div>
          <p className="mt-4 text-2xl font-semibold text-slate-900">{item.value}</p>
        </div>
      ))}
    </section>
  );
}
