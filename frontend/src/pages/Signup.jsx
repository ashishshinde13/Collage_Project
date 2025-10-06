import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

/**
 * Signup page that matches backend register structure:
 * POST /api/auth/register { name, email, password, phone }
 * - Shows client-side validation
 * - Displays server-side validation errors returned by your controller:
 *   - 400 with { errors: { field: msg } } or { msg: '...' }
 * - On success stores token in localStorage and navigates to home ('/')
 */

export default function Signup() {
  const navigate = useNavigate();

  // Form fields expected by backend`
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  // UI state
  const [errors, setErrors] = useState({}); // field errors from client or server
  const [serverMsg, setServerMsg] = useState(''); // general server message
  const [loading, setLoading] = useState(false);

  // small helpers
  const isEmail = (v) => /^[\w\-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(v);

  const validate = () => {
    const next = {};
    if (!name.trim()) next.name = 'Name is required.';
    if (!email.trim()) next.email = 'Email is required.';
    else if (!isEmail(email.trim())) next.email = 'Enter a valid email.';
    if (!password) next.password = 'Password is required.';
    else if (password.length < 6) next.password = 'Password must be at least 6 characters.';
    if (confirm !== password) next.confirm = 'Passwords do not match.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerMsg('');
    if (!validate()) return;

    setLoading(true);
    try {
      const payload = {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        phone: phone ? phone.trim() : undefined
      };

      const res = await axios.post('/api/auth/register', payload);
      // Expecting { token, user: {...} } on success (your controller returns token + user)
      if (res && res.data && res.data.token) {
        // store token and optionally user info
        localStorage.setItem('token', res.data.token);
        if (res.data.user) localStorage.setItem('user', JSON.stringify(res.data.user));
        // redirect to SPA home
        navigate('/');
      } else {
        setServerMsg('Registration succeeded but no token returned.');
      }
    } catch (err) {
      // Read server response and surface errors
      if (err.response && err.response.data) {
        const data = err.response.data;
        // structured validation errors { errors: { field: msg } }
        if (data.errors && typeof data.errors === 'object') {
          setErrors((prev) => ({ ...prev, ...data.errors }));
        } else if (data.msg) {
          setServerMsg(data.msg);
        } else {
          setServerMsg('Registration failed. Please try again.');
        }
      } else {
        setServerMsg('Network or server error. Check backend is running.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Friendly UX: clear server messages when user types
  useEffect(() => {
    if (serverMsg) setServerMsg('');
  }, [name, email, phone, password, confirm]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-slate-900 via-indigo-900 to-sky-700 p-4">
      <style>{`
        @keyframes gradientFlow { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }
        .bg-flow { background-size: 200% 200%; animation: gradientFlow 10s ease-in-out infinite; }
      `}</style>

      <div className="relative z-10 w-full max-w-lg">
        <div className="bg-white/6 backdrop-blur-md border border-white/8 rounded-2xl shadow-xl p-6 sm:p-8">
          <header className="mb-4 text-center">
            <h1 className="text-2xl font-extrabold text-white">Create your Shop Account</h1>
            <p className="text-sm text-slate-200/80 mt-1">Sign up to access shopkeeper dashboard</p>
          </header>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4" noValidate>
            {serverMsg && (
              <div className="rounded-md bg-red-600/80 text-white px-3 py-2 text-sm">
                {serverMsg}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-200/90 mb-1">Full name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full rounded-lg px-4 py-2 bg-white/10 border ${errors.name ? 'border-red-400' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-sky-400 transition`}
                placeholder="Owner's full name"
                aria-invalid={!!errors.name}
                aria-describedby="name-error"
              />
              <p id="name-error" className="mt-1 text-xs text-red-300 min-h-[1em]">{errors.name}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-200/90 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full rounded-lg px-4 py-2 bg-white/10 border ${errors.email ? 'border-red-400' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-sky-400 transition`}
                placeholder="you@shop.com"
                aria-invalid={!!errors.email}
                aria-describedby="email-error"
              />
              <p id="email-error" className="mt-1 text-xs text-red-300 min-h-[1em]">{errors.email}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-200/90 mb-1">Phone (optional)</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg px-4 py-2 bg-white/10 border border-transparent focus:outline-none focus:ring-2 focus:ring-sky-400 transition"
                placeholder="+91 98765 43210"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-200/90 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full rounded-lg px-4 py-2 bg-white/10 border ${errors.password ? 'border-red-400' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-sky-400 transition`}
                placeholder="Choose a secure password"
                aria-invalid={!!errors.password}
                aria-describedby="password-error"
              />
              <p id="password-error" className="mt-1 text-xs text-red-300 min-h-[1em]">{errors.password}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-200/90 mb-1">Confirm Password</label>
              <input
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className={`w-full rounded-lg px-4 py-2 bg-white/10 border ${errors.confirm ? 'border-red-400' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-sky-400 transition`}
                placeholder="Retype your password"
                aria-invalid={!!errors.confirm}
                aria-describedby="confirm-error"
              />
              <p id="confirm-error" className="mt-1 text-xs text-red-300 min-h-[1em]">{errors.confirm}</p>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-lg font-semibold text-slate-900 bg-gradient-to-r from-sky-300 via-indigo-300 to-sky-100 hover:scale-[1.02] transform transition-shadow duration-200 shadow-md"
                aria-label="Create account"
              >
                {loading ? 'Creating account...' : 'Create account'}
              </button>
            </div>
          </form>

          <div className="mt-4 text-center text-xs text-slate-300/70">
            <p>Already registered? <a href="/login" className="text-sky-300 hover:text-white">Sign in</a></p>
          </div>
        </div>

        <p className="mt-3 text-center text-[11px] text-slate-300/60">By creating an account you agree to the Terms & Privacy.</p>
      </div>
    </div>
  );
}
