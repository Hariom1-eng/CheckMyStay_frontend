import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, User as UserIcon } from 'lucide-react';
import { getUsers } from '../api/userService';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    let mounted = true;

    const loadUsers = async () => {
      try {
        const response = await getUsers();
        if (mounted) {
          setUsers(Array.isArray(response) ? response : []);
        }
      } catch (error) {
        console.error('Failed to load users', error);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadUsers();

    return () => {
      mounted = false;
    };
  }, []);

  const filteredUsers = useMemo(() => {
    const term = search.toLowerCase().trim();
    if (!term) return users;

    return users.filter((user) => {
      const values = [user.name, user.email, user.role, user.id]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return values.includes(term);
    });
  }, [search, users]);

  return (
    <div className="space-y-6">
      <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_4px_12px_rgba(15,23,42,0.06)]">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium text-blue-600">User directory</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Users</h1>
            <p className="mt-2 text-sm text-slate-500">All users are loaded</p>
          </div>
          <div className="flex items-center gap-3 w-full max-w-md rounded-xl border border-slate-300 bg-slate-50 px-3 py-2">
            <Search className="h-5 w-5 text-slate-400" />
            <input
              className="w-full bg-transparent outline-none text-sm text-slate-700"
              placeholder="Search users by name, email, or ID"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="h-32 animate-pulse rounded-[24px] bg-slate-200" />
          ))}
        </div>
      ) : filteredUsers.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filteredUsers.map((user) => (
            <Link
              key={user.id}
              to={`/users/${user.id}`}
              className="group block rounded-[24px] border border-slate-200 bg-white p-5 text-left shadow-[0_4px_12px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:border-blue-200"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <UserIcon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <p className="text-lg font-semibold text-slate-900">{user.name || user.email || 'Unknown user'}</p>
                  <p className="mt-1 text-sm text-slate-500">{user.email || 'No email available'}</p>
                </div>
              </div>

              <div className="mt-5 grid gap-2 text-sm text-slate-600">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-slate-800">User ID</span>
                  <span className="truncate text-right">{user.id}</span>
                </div>
                {user.role && (
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-slate-800">Role</span>
                    <span>{user.role}</span>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-[24px] border border-dashed border-slate-200 bg-white p-10 text-center text-slate-500">
          No users found.
        </div>
      )}
    </div>
  );
}
