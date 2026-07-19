import React from 'react';
import { Star } from 'lucide-react';

export default function RatingStars({ value = 0, max = 5, large = false }) {
  return (
    <div className="flex items-center gap-1 text-amber-400">
      {Array.from({ length: max }, (_, index) => {
        const star = index + 1;
        return (
          <Star
            key={star}
            className={`${large ? 'h-5 w-5' : 'h-4 w-4'} ${star <= value ? 'fill-amber-400' : 'text-slate-300'}`}
          />
        );
      })}
    </div>
  );
}
