import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Mail, MapPin, User } from 'lucide-react';
import { getUserById } from '../api/userService';
import { getRatings } from '../api/ratingService';

export default function UserDetails() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadUser = async () => {
      try {
        const [userData, ratingsData] = await Promise.all([getUserById(userId), getRatings()]);
        if (!mounted) return;

        setUser(userData);
        setRatings(
          Array.isArray(ratingsData)
            ? ratingsData.filter((rating) => String(rating.userId) === String(userId))
            : []
        );
      } catch (error) {
        console.error('Failed to load user details', error);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadUser();
    return () => {
      mounted = false;
    };
  }, [userId]);

  if (loading) {
    return (
      <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_4px_12px_rgba(15,23,42,0.06)]">
        <div className="h-8 w-40 animate-pulse rounded-full bg-slate-200" />
        <div className="grid gap-4 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="h-24 animate-pulse rounded-[20px] bg-slate-200" />
          ))}
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-[0_4px_12px_rgba(15,23,42,0.06)]">
        <p className="text-lg font-semibold text-slate-900">User not found</p>
        <Link to="/favorites" className="mt-6 inline-flex rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">
          Back to favorites
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link to="/favorites" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100">
            <ArrowLeft className="h-4 w-4" />
            Back to favorites
          </Link>
          <h1 className="mt-4 text-3xl font-semibold text-slate-900">{user.name || user.email}</h1>
          <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
            <User className="h-4 w-4 text-blue-600" />
            {user.role || 'User'}
          </p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
          <p className="font-semibold text-slate-900">User ID</p>
          <p className="mt-2 break-all text-slate-600">{user.id}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="space-y-6">
          <section className="rounded-4xl border border-slate-200 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.06)]">
            <h2 className="text-2xl font-semibold text-slate-900">Contact info</h2>
            <div className="mt-5 space-y-3 text-sm text-slate-600">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-blue-600" />
                <span>{user.email || 'No email provided.'}</span>
              </div>
              {user.phone && (
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-blue-600" />
                  <span>{user.phone}</span>
                </div>
              )}
            </div>
          </section>

          <section className="rounded-4xl border border-slate-200 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.06)]">
            <h2 className="text-2xl font-semibold text-slate-900">About</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">{user.about || user.bio || 'This user has not added a biography yet.'}</p>
          </section>

          <section className="rounded-4xl border border-slate-200 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.06)]">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-slate-900">User ratings</h2>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">{ratings.length} reviews</span>
            </div>
            <div className="mt-6 space-y-4">
              {ratings.length > 0 ? (
                ratings.map((rating) => (
                  <div key={rating.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-semibold text-slate-900">Rating: {rating.rating ?? rating.stars ?? 'N/A'}</p>
                      <span className="text-sm text-slate-500">ID: {rating.id}</span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{rating.feedback || rating.description || rating.comment || 'No review text available.'}</p>
                  </div>
                ))
              ) : (
                <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-8 text-center text-slate-500">
                  This user has no ratings yet.
                </div>
              )}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.06)]">
            <h2 className="text-xl font-semibold text-slate-900">Profile summary</h2>
            <div className="mt-5 space-y-3 text-sm text-slate-600">
              <div className="flex justify-between">
                <span className="font-medium text-slate-800">Name</span>
                <span>{user.name || 'Unknown'}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-slate-800">Email</span>
                <span>{user.email || 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-slate-800">Role</span>
                <span>{user.role || 'User'}</span>
              </div>
            </div>
          </div>

          <div className="rounded-4xl border border-slate-200 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.06)]">
            <h2 className="text-xl font-semibold text-slate-900">User activity</h2>
            <p className="mt-4 text-sm text-slate-600">This page displays backend-powered user data only.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
