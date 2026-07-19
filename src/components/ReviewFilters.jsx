import React from 'react';

const filters = ['All', '5★', '4★', '3★', '2★', '1★'];

export default function ReviewFilters({ activeFilter, onFilterChange }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {filters.map((filter) => {
        const isActive = activeFilter === filter;
        return (
          <button
            key={filter}
            onClick={() => onFilterChange(filter)}
            className={`rounded-full px-3.5 py-2 text-sm font-semibold transition ${
              isActive
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700'
            }`}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
}
