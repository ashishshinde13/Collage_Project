import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [user, setUser] = useState(null); // logged-in user
  const navRef = useRef(null);
  const navigate = useNavigate();

  // central loader for current user
  const loadUser = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setUser(null);
      return;
    }
    try {
      const res = await axios.get('/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res?.data?.user) setUser(res.data.user);
      else setUser(null);
    } catch (err) {
      console.warn('Failed to fetch profile:', err?.response?.data || err.message);
      setUser(null);
    }
  };

  // initial load
  useEffect(() => {
    loadUser();
    // also attempt to use cached user stored in localStorage (if present) for instant UI,
    // then overwrite once /me returns.
    try {
      const cached = localStorage.getItem('user');
      if (cached && !user) setUser(JSON.parse(cached));
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Listen to storage event (other tabs) and a custom authChanged event for same-tab updates
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === 'token' || e.key === 'user') {
        loadUser();
      }
    };
    const onAuthChanged = () => loadUser();

    window.addEventListener('storage', onStorage);
    window.addEventListener('authChanged', onAuthChanged);

    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('authChanged', onAuthChanged);
    };
  }, []);

  // logout
  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    // notify other listeners (same tab)
    window.dispatchEvent(new Event('authChanged'));
    navigate('/login');
  }

  // close dropdowns on outside click
  useEffect(() => {
    const onDocClick = (e) => {
      if (!navRef.current) return;
      if (!navRef.current.contains(e.target)) setOpenDropdown(null);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  // small key handler: Esc closes menus
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // avatar initial safe helper
  const avatarInitial = (() => {
    const source = user?.name || user?.email || 'U';
    return source && typeof source === 'string' && source.length > 0 ? source.charAt(0).toUpperCase() : 'U';
  })();

  return (
    <header ref={navRef} className="fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur-lg shadow-2xl border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo - Bigger and more prominent */}
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-4 group" aria-label="SetupSphere home">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                  <path d="M3 9h18v2H3z" fill="currentColor" />
                  <path d="M3 13h14v2H3z" fill="currentColor" />
                  <path d="M3 17h10v2H3z" fill="currentColor" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-900 bg-clip-text text-transparent">
                  SetupSphere
                </span>
                <span className="text-xs text-slate-500 font-medium">Complete Shop Solutions</span>
              </div>
            </Link>
          </div>

          {/* Desktop nav - Bigger and more prominent */}
          <nav className="hidden lg:flex lg:items-center lg:gap-8">
            <Link 
              to="/" 
              className="text-slate-700 hover:text-orange-500 font-semibold text-lg transition-colors duration-200 py-2 px-1 border-b-2 border-transparent hover:border-orange-500"
            >
              Home
            </Link>
            <Link 
              to="/products" 
              className="text-slate-700 hover:text-orange-500 font-semibold text-lg transition-colors duration-200 py-2 px-1 border-b-2 border-transparent hover:border-orange-500"
            >
              Products
            </Link>
            <Link 
              to="/about" 
              className="text-slate-700 hover:text-orange-500 font-semibold text-lg transition-colors duration-200 py-2 px-1 border-b-2 border-transparent hover:border-orange-500"
            >
              About
            </Link>
            <Link 
              to="/services" 
              className="text-slate-700 hover:text-orange-500 font-semibold text-lg transition-colors duration-200 py-2 px-1 border-b-2 border-transparent hover:border-orange-500"
            >
              Services
            </Link>
            <Link 
              to="/contact" 
              className="text-slate-700 hover:text-orange-500 font-semibold text-lg transition-colors duration-200 py-2 px-1 border-b-2 border-transparent hover:border-orange-500"
            >
              Contact
            </Link>
          </nav>

          {/* Right area: profile or login - Bigger and more prominent */}
          <div className="flex items-center gap-4">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setOpenDropdown((s) => (s === 'profile' ? null : 'profile'))}
                  className="flex items-center gap-3 text-slate-700 px-4 py-2 rounded-xl hover:bg-slate-100 transition-colors duration-200 border border-slate-200"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold text-lg shadow-md">
                    {avatarInitial}
                  </div>
                  <div className="hidden md:flex flex-col items-start">
                    <span className="font-semibold text-slate-800">{user.name || user.email}</span>
                    <span className="text-xs text-slate-500">My Account</span>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-slate-400">
                    <path d="M7 10l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                {openDropdown === 'profile' && (
                  <div className="absolute right-0 mt-3 w-64 bg-white border border-slate-200 rounded-2xl shadow-2xl py-3">
                    <div className="px-4 py-3 border-b border-slate-100">
                      <div className="font-semibold text-slate-800">{user.name || 'User'}</div>
                      <div className="text-sm text-slate-500 truncate">{user.email}</div>
                    </div>
                    <Link 
                      to="/profile" 
                      onClick={() => setOpenDropdown(null)} 
                      className="flex items-center gap-3 px-4 py-3 text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-slate-400">
                        <path d="M12 12a4 4 0 100-8 4 4 0 000 8z" stroke="currentColor" strokeWidth="2"/>
                        <path d="M18 22v-2a6 6 0 00-12 0v2" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                      Profile & Settings
                    </Link>
                    <Link 
                      to="/orders" 
                      onClick={() => setOpenDropdown(null)} 
                      className="flex items-center gap-3 px-4 py-3 text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-slate-400">
                        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                      My Orders
                    </Link>
                    <button 
                      onClick={handleLogout} 
                      className="flex items-center gap-3 w-full text-left px-4 py-3 text-slate-700 hover:bg-slate-50 transition-colors border-t border-slate-100 mt-2"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-slate-400">
                        <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link 
                  to="/login" 
                  className="px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  Login
                </Link>
              </div>
            )}

            {/* Mobile hamburger - Bigger */}
            <button 
              onClick={() => setMobileOpen((s) => !s)} 
              aria-label="Toggle menu" 
              className="lg:hidden p-3 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors duration-200 inline-flex items-center justify-center"
            >
              <svg width="28" height="20" viewBox="0 0 24 16" fill="none">
                <path d="M0 1h24M0 8h24M0 15h24" stroke="#374151" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu - Bigger and more prominent */}
      <div className={`lg:hidden bg-white border-t border-slate-200 ${mobileOpen ? 'max-h-screen' : 'max-h-0 overflow-hidden'} transition-[max-height] duration-300 ease-in-out shadow-2xl`}>
        <div className="px-6 pt-6 pb-8 space-y-4">
          <Link 
            to="/" 
            onClick={() => setMobileOpen(false)} 
            className="block text-slate-800 font-semibold text-lg py-3 px-4 rounded-xl hover:bg-slate-50 transition-colors border-l-4 border-orange-500"
          >
            Home
          </Link>
          <Link 
            to="/products" 
            onClick={() => setMobileOpen(false)} 
            className="block text-slate-700 font-semibold text-lg py-3 px-4 rounded-xl hover:bg-slate-50 transition-colors"
          >
            Products
          </Link>
          <Link 
            to="/about" 
            onClick={() => setMobileOpen(false)} 
            className="block text-slate-700 font-semibold text-lg py-3 px-4 rounded-xl hover:bg-slate-50 transition-colors"
          >
            About
          </Link>
          <Link 
            to="/services" 
            onClick={() => setMobileOpen(false)} 
            className="block text-slate-700 font-semibold text-lg py-3 px-4 rounded-xl hover:bg-slate-50 transition-colors"
          >
            Services
          </Link>
          <Link 
            to="/contact" 
            onClick={() => setMobileOpen(false)} 
            className="block text-slate-700 font-semibold text-lg py-3 px-4 rounded-xl hover:bg-slate-50 transition-colors"
          >
            Contact
          </Link>
          
          <div className="pt-4 border-t border-slate-200">
            {user ? (
              <>
                <div className="px-4 py-3 mb-3 bg-slate-50 rounded-xl">
                  <div className="font-semibold text-slate-800">{user.name || 'User'}</div>
                  <div className="text-sm text-slate-500">{user.email}</div>
                </div>
                <Link 
                  to="/profile" 
                  onClick={() => setMobileOpen(false)} 
                  className="block text-slate-700 font-medium py-3 px-4 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  Profile
                </Link>
                <Link 
                  to="/orders" 
                  onClick={() => setMobileOpen(false)} 
                  className="block text-slate-700 font-medium py-3 px-4 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  My Orders
                </Link>
                <button 
                  onClick={() => { handleLogout(); setMobileOpen(false); }} 
                  className="w-full mt-4 text-white bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-4 rounded-xl font-semibold shadow-lg"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link 
                to="/login" 
                onClick={() => setMobileOpen(false)} 
                className="block w-full text-center text-white bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}