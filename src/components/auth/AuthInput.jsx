import React from 'react';

export default function AuthInput({ label, icon: Icon, type = 'text', ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700">{label}</span>
      <div className="relative">
        {Icon && (
          <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-400">
            <Icon className="h-4 w-4" />
          </span>
        )}
        <input
          type={type}
          className="w-full rounded-2xl border border-slate-200 bg-white/90 py-3.5 pl-11 pr-4 text-sm text-slate-800 shadow-[0_8px_30px_rgba(15,23,42,0.04)] outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          {...props}
        />
      </div>
    </label>
  );
}
