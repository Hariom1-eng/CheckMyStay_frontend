import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Sparkles,
  LogOut,
  Home,
  Hotel,
  Heart,
  Star,
  Menu,
  X,
} from 'lucide-react';
import { useUser } from '../contexts/UserContext';

function LogoutConfirmationModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/35 px-4 py-6 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            role="dialog"
            aria-modal="true"
            aria-label="Logout confirmation"
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-[420px] rounded-[24px] border border-white/70 bg-white/90 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.16)] backdrop-blur-xl"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500 shadow-sm">
              <LogOut className="h-6 w-6" />
            </div>

            <div className="mt-5 text-center">
              <h3 className="text-xl font-semibold tracking-tight text-slate-900">Logout from CheckMyStay?</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Are you sure you want to sign out of your account? You can sign in again anytime.
              </p>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-all duration-300 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  localStorage.removeItem('token');
                  localStorage.removeItem('user');
                  window.location.href = '/';
                }}
                className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-500 to-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(220,38,38,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:from-red-600 hover:to-red-700"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default function Navbar() {
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useUser();

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Hotels', path: '/hotels', icon: Hotel },
    { name: 'Favorites', path: '/favorites', icon: Heart },
    { name: 'Ratings', path: '/ratings', icon: Star },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 overflow-hidden border-b border-white/40 bg-white/80 backdrop-blur-2xl shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-0 top-0 h-full w-full bg-gradient-to-r from-[#d6dce3] via-[#d8dbdd] to-[#f1e1d1]" />
          <div className="absolute -left-32 -top-20 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-orange-100/40 blur-3xl" />
        </div>

        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-sky-500 text-white shadow-xl">
                <Sparkles className="h-6 w-6" />
              </div>
              <div className="hidden md:block">
                <h2 className="text-lg font-black text-slate-900">CheckMyStay</h2>
                <p className="text-xs text-slate-500">Luxury Hotel Reviews</p>
              </div>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <nav className="hidden lg:flex items-center gap-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `group flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-900/20'
                        : 'text-slate-900 hover:bg-blue-50 hover:text-blue-600'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/profile"
              className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-3 py-2 shadow-sm transition hover:border-slate-300"
            >
              <img
                src={
                  user?.profileImage
                    ? user.profileImage
                    : `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=2563eb&color=ffffff`
                }
                alt={user?.name || 'User'}
                className="h-10 w-10 rounded-full object-cover"
              />
              <div className="hidden lg:block text-left">
                <div className="text-sm font-semibold text-slate-900">{user?.name || 'Guest'}</div>
                <div className="text-xs text-slate-500">{user?.email || ''}</div>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setIsLogoutOpen(true)}
              className="flex h-10 items-center gap-2 rounded-full border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 shadow-sm transition duration-300 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-white/70 bg-white/95 lg:hidden"
            >
              <div className="space-y-2 px-4 py-4 sm:px-6">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                          isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-100'
                        }`
                      }
                    >
                      <Icon className="h-4 w-4" />
                      {item.name}
                    </NavLink>
                  );
                })}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <LogoutConfirmationModal isOpen={isLogoutOpen} onClose={() => setIsLogoutOpen(false)} />
    </>
  );
}
