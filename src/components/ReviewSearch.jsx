import React from 'react';
import { Search } from 'lucide-react';

export default function ReviewSearch({ value, onChange }) {
  return (
    <label className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <Search className="h-4 w-4 text-slate-400" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search reviews"
        className="w-full border-none bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
      />
    </label>
  );
}
