import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

export default function SearchBar() {
  const [q, setQ] = useState('');
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if (!q) return;
    navigate(`/hotels?q=${encodeURIComponent(q)}`);
  };

  return (
    <form
      onSubmit={submit}
      className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-[0_4px_12px_rgba(15,23,42,0.06)]"
    >
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search hotels or cities"
          className="soft-input w-full rounded-xl py-3 pl-11 pr-4 text-sm outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
        />
      </div>
      <button
        aria-label="search"
        type="submit"
        className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-700 hover:shadow-sm"
      >
        <Search className="h-4 w-4" />
        <span>Search</span>
      </button>
    </form>
  );
}
