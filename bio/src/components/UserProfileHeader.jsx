import React, { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { LogOut } from 'lucide-react';

export default function UserProfileHeader() {
  const [user, setUser] = useState(null);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const userData = await base44.auth.me();
      setUser(userData);
    } catch (error) {
      console.error('Failed to load user:', error);
    }
  };

  const handleLogout = () => {
    base44.auth.logout();
  };

  if (!user) return null;

  return (
    <div className="fixed top-6 right-6 z-50">
      <div className="relative">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="group flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2 hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105"
        >
          {user.avatar_url ? (
            <img
              src={user.avatar_url}
              alt={user.full_name}
              className="w-8 h-8 rounded-full object-cover border border-white/20 group-hover:border-white/40 transition-all duration-300"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 group-hover:border-white/40 flex items-center justify-center text-white/80 text-sm font-semibold transition-all duration-300">
              {user.full_name?.[0]?.toUpperCase() || 'U'}
            </div>
          )}
          <span className="text-white/80 text-sm font-medium group-hover:text-white transition-colors duration-300">
            {user.full_name || 'User'}
          </span>
        </button>

        {showMenu && (
          <div className="absolute top-full right-0 mt-2 w-56 bg-black/90 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="p-4 border-b border-white/10">
              <p className="text-white font-medium text-sm">{user.full_name}</p>
              <p className="text-white/40 text-xs">{user.email}</p>
              {user.bio && (
                <p className="text-white/60 text-xs mt-2 line-clamp-2">{user.bio}</p>
              )}
            </div>
            <div className="py-2">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all duration-200"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm">Logout</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {showMenu && (
        <div
          className="fixed inset-0 z-[-1]"
          onClick={() => setShowMenu(false)}
        />
      )}
    </div>
  );
}