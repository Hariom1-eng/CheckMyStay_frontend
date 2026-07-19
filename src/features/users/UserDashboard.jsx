import React, { useState, useEffect } from 'react';
import { getAllUsers, getUserById } from '../../api/userService';
import { mockUsers } from '../../data/mockData';
import { Search, UserCheck, ShieldAlert, Cpu, Mail, Briefcase, ChevronRight, User, Eye, RefreshCw, X } from 'lucide-react';

export default function UserDashboard({ token, demoMode, triggerError }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  // Load the overall user directory list
  const loadUsers = async () => {
    setLoading(true);
    setSelectedUser(null);
    if (demoMode) {
      setTimeout(() => {
        setUsers(mockUsers);
        setLoading(false);
      }, 400);
    } else {
      try {
        const data = await getAllUsers(token);
        setUsers(data || []);
      } catch (error) {
        console.error("Error loading live users from Port 8081:", error);
        // Alert the administrator of Port 8081 being unreachable
        triggerError('8081', 'User Microservice', error.message || 'Connection refused or token expired');
        setUsers([]); // fallback to empty state
      } finally {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    loadUsers();
  }, [demoMode, token]);

  // Load a single user details to check detail endpoint
  const handleViewUserDetail = async (userId) => {
    setLoadingDetail(true);
    if (demoMode) {
      setTimeout(() => {
        const localUser = mockUsers.find(u => u.id === userId);
        setSelectedUser(localUser || null);
        setLoadingDetail(false);
      }, 300);
    } else {
      try {
        const data = await getUserById(userId, token);
        setSelectedUser(data || null);
      } catch (error) {
        console.error(`Error loading user ${userId} from Port 8081:`, error);
        triggerError('8081', 'User Microservice', `Failed to load details for user ${userId}. Port 8081 unreachable.`);
      } finally {
        setLoadingDetail(false);
      }
    }
  };

  const filteredUsers = (users || []).filter(user => {
    const term = searchQuery.toLowerCase();
    return (
      (user.name && user.name.toLowerCase().includes(term)) ||
      (user.email && user.email.toLowerCase().includes(term)) ||
      (user.role && user.role.toLowerCase().includes(term)) ||
      (user.id && user.id.toLowerCase().includes(term))
    );
  });

  return (
    <div className="space-y-6 font-sans">
      
      {/* Title & Information segment */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-md">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
            <UserCheck className="w-5 h-5 text-emerald-400" />
            <span>User Directory Engine</span>
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Browse registered platform coordinators, secure administrators, and high-tier hospitality indices.
          </p>
        </div>
        
        {/* Source info tag */}
        <div className="flex items-center space-x-2 self-start md:self-auto">
          <span className="text-xs text-slate-400 font-mono">Microservice URI:</span>
          <span className="text-xs px-2.5 py-1 font-mono rounded bg-slate-950 border border-slate-800 text-emerald-400">
            {demoMode ? 'sandbox-memory' : 'http://localhost:8081'}
          </span>
          <button 
            onClick={loadUsers} 
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all border border-slate-750" 
            title="Reload directory"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Users list area (Takes 2 cols if user is selected, or full row if not) */}
        <div className={`space-y-4 ${selectedUser ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
          
          {/* Filtering operations bar */}
          <div className="flex bg-slate-900 p-3.5 rounded-xl border border-slate-800 shadow-sm">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="search-user-input"
                type="text"
                placeholder="Search by name, email string, role, or unique identifier..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 text-slate-100 placeholder-slate-500 text-xs pl-9 pr-4 py-2 rounded-lg border border-slate-800 focus:outline-none focus:border-emerald-500 transition-all font-mono"
              />
            </div>
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="ml-2 text-xs text-slate-400 hover:text-slate-200 px-3 py-2 bg-slate-820 rounded-lg hover:bg-slate-700 transition"
              >
                Clear
              </button>
            )}
          </div>

          {/* Table / Cards content view */}
          {loading ? (
            /* skeleton grids */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" id="users-skeleton-grid">
              {[1, 2, 3].map((idx) => (
                <div key={idx} className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3 animate-pulse">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-slate-800"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-slate-800 rounded w-2/3"></div>
                      <div className="h-3 bg-slate-800 rounded w-1/2"></div>
                    </div>
                  </div>
                  <div className="h-3 bg-slate-800 rounded w-full pt-1"></div>
                  <div className="h-3 bg-slate-800 rounded w-5/6"></div>
                </div>
              ))}
            </div>
          ) : filteredUsers.length === 0 ? (
            /* Graceful Empty fallbacks with placeholders */
            <div className="flex flex-col items-center justify-center py-16 px-4 bg-slate-900/60 rounded-2xl border border-dashed border-slate-800 text-center" id="users-empty-state">
              <div className="w-12 h-12 rounded-full bg-slate-950/80 flex items-center justify-center text-slate-500 mb-4">
                <User className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold text-slate-350">No users found</p>
              <p className="text-xs text-slate-500 mt-1 max-w-sm">
                No profiles matching your query was returned by the User microservice database. Please verify service records.
              </p>
            </div>
          ) : (
            /* Responsive Modern Cards Grid */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" id="users-grid">
              {filteredUsers.map((user) => {
                const isSelected = selectedUser && selectedUser.id === user.id;
                return (
                  <div
                    key={user.id}
                    id={`user-card-${user.id}`}
                    onClick={() => handleViewUserDetail(user.id)}
                    className={`bg-slate-900/90 hover:bg-slate-850 p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between relative group ${
                      isSelected 
                        ? 'border-emerald-500 shadow-md shadow-emerald-950/20 bg-slate-850' 
                        : 'border-slate-800 hover:border-slate-700 shadow-sm'
                    }`}
                  >
                    <div>
                      {/* Top profile Header inside card */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-11 h-11 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center text-emerald-400 font-bold text-sm">
                            {user.name ? user.name.charAt(0) : 'U'}
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">
                              {user.name || <span className="italic text-slate-500">Unnamed User</span>}
                            </h4>
                            <p className="text-[10px] font-mono text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded mt-0.5 inline-block">
                              {user.role || 'User'}
                            </p>
                          </div>
                        </div>
                        <Eye className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300 transition-colors" />
                      </div>

                      {/* Bio outline */}
                      <p className="text-xs text-slate-400 mt-4 line-clamp-2 leading-relaxed">
                        {user.bio || <span className="italic text-slate-500">No profile description provided.</span>}
                      </p>
                    </div>

                    {/* Bottom mail section */}
                    <div className="mt-4 pt-3 border-t border-slate-850 flex items-center justify-between text-[10px] font-mono text-slate-400">
                      <div className="flex items-center space-x-1">
                        <Mail className="w-3 h-3 text-slate-500" />
                        <span className="truncate max-w-[130px]">{user.email || 'N/A'}</span>
                      </div>
                      <span className="text-slate-500">ID: {user.id}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Detailed panel - dynamic drilldown */}
        {selectedUser && (
          <div className="bg-slate-900 border border-emerald-500/40 rounded-2xl p-6 space-y-6 shadow-xl relative animate-fade-in" id="user-details-panel">
            <button 
              onClick={() => setSelectedUser(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-slate-100 transition border border-slate-850"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-4">
              <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full inline-block">
                Inspecting Node Data
              </span>
              
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-full bg-slate-950 border-2 border-emerald-500 flex items-center justify-center font-bold text-lg text-emerald-400 shadow-md">
                  {selectedUser.name ? selectedUser.name.charAt(0) : 'U'}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-100">
                    {selectedUser.name || 'Anonymous User'}
                  </h3>
                  <p className="text-xs font-mono text-slate-400">
                    ID: {selectedUser.id}
                  </p>
                </div>
              </div>
            </div>

            <hr className="border-slate-850" />

            {/* Core user attributes */}
            <div className="space-y-4">
              <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-850 flex items-start space-x-3">
                <Briefcase className="w-4.5 h-4.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[10px] font-mono uppercase text-slate-500">System Role</p>
                  <p className="text-xs text-slate-200 font-semibold">{selectedUser.role || 'Unspecified Role'}</p>
                </div>
              </div>

              <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-850 flex items-start space-x-3">
                <Mail className="w-4.5 h-4.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[10px] font-mono uppercase text-slate-500">Email Address</p>
                  <p className="text-xs text-slate-200 font-mono select-all">{selectedUser.email || 'N/A'}</p>
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-1.5">
                <p className="text-[10px] font-mono uppercase text-slate-500">Biography & Platform Focus</p>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {selectedUser.bio || "No biography details cataloged on this profile."}
                </p>
              </div>
            </div>
            
            <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-850/60 flex items-center space-x-2 text-[10px] text-slate-400 font-mono">
              <Cpu className="w-3.5 h-3.5 text-emerald-500" />
              <span>Full authorization details synchronized successfully.</span>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
