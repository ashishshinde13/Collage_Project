import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

/**
 * Login page component
 * - Tailwind-based styling (glassmorphism)
 * - Lightweight CSS animations for background and floating shapes
 * - Client-side validation (email/username + password)
 * - "Remember me" persists username/email in localStorage
 * - Redirects to app home route on success (useNavigate). If you want a static redirect
 *   to home.html, set `STATIC_REDIRECT = true` below or replace navigate('/') with
 *   `window.location.href = 'home.html'`.
 */

const STATIC_REDIRECT = false; // set true if you want to redirect to home.html instead of SPA navigation

export default function Login() {
  const navigate = typeof useNavigate === 'function' ? useNavigate() : null;
  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  // Load remembered username/email
  useEffect(() => {
    try {
      const saved = localStorage.getItem('shop_setup_remember');
      if (saved) {
        setEmailOrUsername(saved);
        setRemember(true);
      }
    } catch (e) {
      // localStorage may be disabled in some browsers — fail gracefully
    }
  }, []);

  const validateEmailOrUsername = (value) => {
    const v = value.trim();
    if (!v) return 'Email or username is required.';
    // a permissive check: accept email or alphanumeric username (3+ chars)
    const emailRegex = /^[\w\-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
    const usernameRegex = /^[a-zA-Z0-9_]{3,}$/;
    if (emailRegex.test(v) || usernameRegex.test(v)) return '';
    return 'Enter a valid email or username (3+ chars).';
  };

  const validatePassword = (value) => {
    if (!value) return 'Password is required.';
    if (value.length < 6) return 'Password must be at least 6 characters.';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const emailErr = validateEmailOrUsername(emailOrUsername);
    const pwdErr = validatePassword(password);
    setErrors({ email: emailErr, password: pwdErr });
    if (emailErr || pwdErr) return;

    // Save remember preference
    try {
      if (remember) localStorage.setItem('shop_setup_remember', emailOrUsername.trim());
      else localStorage.removeItem('shop_setup_remember');
    } catch (err) {
      // ignore storage errors
    }

    setLoading(true);
    try {
      // Replace this block with actual API call (fetch/axios) to your backend.
      const res = await axios.post('/api/auth/login', { email: emailOrUsername, password });
      const { token, user } = res.data; // adjust based on your API response
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user)); // if you have user
      window.dispatchEvent(new Event('authChanged')); // <-- notify Navbar and other listeners
      setLoading(false);
      // On success redirect:
      if (STATIC_REDIRECT) {
        // For static site redirect to home.html:
        window.location.href = 'home.html';
      } else if (navigate) {
        navigate('/'); // SPA home route (replace with '/home' if needed)
      } else {
        // fallback if react-router is not present
        window.location.href = '/';
      }
    } catch (error) {
      setLoading(false);
      // handle error (show message, etc.)
      console.error('Login error:', error);
      setErrors((prev) => ({ ...prev, password: 'Invalid email/username or password.' }));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-900 to-sky-700">
      {/* Embedded lightweight CSS for gradient animation & floating shapes */}
      <style>{`
        /* gradient flow */
        @keyframes gradientFlow {
          0% { background-position: 0% 50% }
          50% { background-position: 100% 50% }
          100% { background-position: 0% 50% }
        }
        .bg-flow {
          background-size: 200% 200%;
          animation: gradientFlow 10s ease-in-out infinite;
        }
        /* subtle floating */
        @keyframes floatY {
          0% { transform: translateY(0); }
          50% { transform: translateY(-18px); }
          100% { transform: translateY(0); }
        }
      `}</style>

      {/* Floating shapes (pure CSS, low cost) */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 0 }}
      >
        <div className="bg-flow absolute -left-32 -top-20 w-72 h-72 rounded-full opacity-20 blur-3xl" style={{ background: 'radial-gradient(circle at 10% 20%, #7dd3fc, transparent 20%), radial-gradient(circle at 80% 80%, #60a5fa, transparent 20%)', animation: 'floatY 9s ease-in-out infinite' }} />
        <div className="bg-flow absolute -right-20 -bottom-24 w-96 h-96 rounded-full opacity-18 blur-2xl" style={{ background: 'radial-gradient(circle at 10% 20%, #a78bfa, transparent 20%), radial-gradient(circle at 80% 80%, #60a5fa, transparent 20%)', animation: 'floatY 11s ease-in-out infinite', animationDelay: '2s' }} />
        <div className="absolute left-1/2 top-8 w-56 h-56 -translate-x-1/2 rounded-full opacity-10 blur-xl" style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))' }} />
      </div>

      {/* Login card */}
      <main className="relative z-10 w-full max-w-md p-6 sm:p-10">
        <div className="bg-white/6 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl p-6 sm:p-8">
          <header className="mb-4 sm:mb-6 text-center">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white drop-shadow-md">Shopkeeper Login</h1>
            <p className="text-sm text-slate-200/80 mt-1">Access your shop dashboard — buy essentials at best prices</p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-200/90 mb-1">Email or Username</label>
              <input
                id="email"
                name="email"
                type="text"
                value={emailOrUsername}
                onChange={(e) => setEmailOrUsername(e.target.value)}
                aria-invalid={!!errors.email}
                aria-describedby="email-error"
                className={`w-full rounded-lg px-4 py-2 bg-white/10 border ${errors.email ? 'border-red-400' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-sky-400 transition`}
                placeholder="you@shop.com or username"
              />
              <p id="email-error" className="mt-1 text-xs text-red-300 min-h-[1em]">{errors.email}</p>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-200/90 mb-1">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={!!errors.password}
                aria-describedby="password-error"
                className={`w-full rounded-lg px-4 py-2 bg-white/10 border ${errors.password ? 'border-red-400' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-sky-400 transition`}
                placeholder="••••••••"
              />
              <p id="password-error" className="mt-1 text-xs text-red-300 min-h-[1em]">{errors.password}</p>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="inline-flex items-center gap-2 text-slate-200/90">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 rounded border-white/20 bg-white/5 focus:ring-2 focus:ring-sky-400"
                />
                Remember me
              </label>
              <a href="#forgot" className="text-sky-300 hover:text-white transition">Forgot password?</a>
            </div>

            <div>
              <button
                type="submit"
                aria-label="Login"
                className="w-full py-3 rounded-lg font-semibold text-slate-900 bg-gradient-to-r from-sky-300 via-indigo-300 to-sky-100 hover:scale-[1.02] transform transition-shadow duration-200 shadow-md"
                disabled={loading}
                style={{ boxShadow: '0 8px 30px rgba(14,165,233,0.12)' }}
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </div>
          </form>

          <div className="mt-5 text-center text-xs text-slate-300/70">
            <p>Not a shopkeeper yet? <a href="/signup" className="text-sky-300 hover:text-white">Create an account</a></p>
          </div>
        </div>

        {/* small footer note */}
        <p className="mt-3 text-center text-[11px] text-slate-300/60">Secure access • OTP email login available in account settings</p>
      </main>
    </div>
  );
}
