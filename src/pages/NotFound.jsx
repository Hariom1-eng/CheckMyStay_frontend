import React from 'react';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl rounded-[24px] border border-slate-200 bg-white px-8 py-20 text-center shadow-[0_4px_12px_rgba(15,23,42,0.06)]">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
        <Compass className="h-6 w-6" />
      </div>
      <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-900">404</h1>
      <p className="mt-3 text-slate-500">Page not found</p>
    </div>
  );
}
