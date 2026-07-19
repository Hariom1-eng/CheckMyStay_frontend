import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

export default function Toast({ message, variant }) {
  const icon = variant === 'success' ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />;
  const ring = variant === 'success' ? 'ring-blue-100' : 'ring-slate-100';

  return (
    <div className={`pointer-events-auto overflow-hidden rounded-3xl border border-slate-200 bg-white px-5 py-4 shadow-[0_18px_46px_rgba(15,23,42,0.12)] ${ring}`}>
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          {icon}
        </div>
        <div className="text-sm font-medium text-slate-900">{message}</div>
      </div>
    </div>
  );
}
