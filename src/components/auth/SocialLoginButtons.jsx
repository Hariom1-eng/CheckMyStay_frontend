import React from 'react';
import { Chrome, Github, Apple } from 'lucide-react';

const socials = [
  { label: 'Google', icon: Chrome },
  { label: 'GitHub', icon: Github },
  { label: 'Apple', icon: Apple },
];

export default function SocialLoginButtons() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {socials.map(({ label, icon: Icon }) => (
        <button
          key={label}
          type="button"
          className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white/80 px-3 py-3 text-sm font-medium text-slate-700 shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50/70"
        >
          <Icon className="h-4 w-4" />
          {label}
        </button>
      ))}
    </div>
  );
}
