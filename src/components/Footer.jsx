import React from 'react';

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white py-8 bg-gradient-to-r from-[#d6dce3] via-[#d8dbdd] to-[#f1e1d1]">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:px-6 lg:px-8 md:flex-row md:items-center md:justify-between ">
        <div>
          <div className="text-sm font-semibold text-slate-900">CheckMyStay</div>
          <div className="text-xs text-slate-500">Discover, review, and travel better</div>
        </div>
        <div className="text-xs bg-black/500">Copyright 2026 CheckMyStay. Designed with care.</div>
      </div>
    </footer>
  );
}
