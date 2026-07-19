import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';
import { Sparkles } from 'lucide-react';

export default function AuthLayout() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-900">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.24),_transparent_40%),linear-gradient(135deg,_rgba(255,255,255,0.95),_rgba(226,232,240,0.78))]" />
        <div className="absolute inset-0 backdrop-blur-[22px]" />
        <div className="absolute inset-0 bg-slate-950/35" />
      </div>

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 scale-110 opacity-60 blur-[2px]">
          <div className="mx-auto flex h-full max-w-7xl flex-col px-6 py-8 lg:px-10">
            <header className="flex items-center justify-between rounded-full border border-white/40 bg-white/70 px-6 py-4 shadow-[0_12px_45px_rgba(15,23,42,0.08)] backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-sky-500 text-white shadow-sm">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900">CheckMyStay</div>
                  <div className="text-[11px] text-slate-500">Luxury stays, refined reviews</div>
                </div>
              </div>
              <div className="hidden rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-600 sm:block">
                Premium access
              </div>
            </header>

            <div className="mt-8 grid flex-1 gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-[32px] border border-white/40 bg-white/70 p-6 shadow-[0_18px_55px_rgba(15,23,42,0.10)] backdrop-blur-xl">
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span>Featured escape</span>
                  <span className="rounded-full bg-blue-600/10 px-3 py-1 font-medium text-blue-700">Trending</span>
                </div>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {[1, 2].map((item) => (
                    <div key={item} className="rounded-[24px] border border-slate-200 bg-white/80 p-4 shadow-sm">
                      <div className="h-28 rounded-[18px] bg-gradient-to-br from-slate-200 via-slate-100 to-blue-100" />
                      <div className="mt-4 h-3 w-24 rounded-full bg-slate-200" />
                      <div className="mt-2 h-3 w-16 rounded-full bg-slate-100" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[32px] border border-white/40 bg-white/70 p-6 shadow-[0_18px_55px_rgba(15,23,42,0.10)] backdrop-blur-xl">
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span>Traveler favorites</span>
                  <span className="font-medium text-slate-700">4.9/5</span>
                </div>
                <div className="mt-6 space-y-3">
                  {[1, 2, 3].map((item) => (
                    <div key={item} className="flex items-center gap-3 rounded-[20px] border border-slate-200 bg-white/80 p-3 shadow-sm">
                      <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-blue-100 to-sky-100" />
                      <div className="flex-1">
                        <div className="h-3 w-24 rounded-full bg-slate-200" />
                        <div className="mt-2 h-3 w-32 rounded-full bg-slate-100" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex min-h-screen items-center justify-center p-4 sm:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="w-full max-w-[540px] rounded-[32px] border border-white/70 bg-white/85 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.16)] backdrop-blur-2xl sm:p-8 lg:p-10"
        >
          <AnimatePresence mode="wait" initial={false}>
            {isLogin ? (
              <motion.div key="login" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.25 }}>
                <LoginForm onSwitch={() => setIsLogin(false)} />
              </motion.div>
            ) : (
              <motion.div key="signup" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.25 }}>
                <SignupForm onSwitch={() => setIsLogin(true)} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
