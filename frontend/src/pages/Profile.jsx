import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

/**
 * Profile page (patched)
 * - Replaced Unicode ellipsis / special characters to avoid parser issues
 * - Small defensive guard for avatar initial
 */

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '' });
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);

  // Fetch profile
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    (async () => {
      setLoading(true);
      setErr('');
      try {
        const res = await axios.get('/api/auth/me', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res?.data?.user) {
          setUser(res.data.user);
          setForm({ name: res.data.user.name || '', phone: res.data.user.phone || '' });
        } else {
          setErr('Profile not found');
        }
      } catch (e) {
        const status = e?.response?.status;
        if (status === 401) {
          localStorage.removeItem('token');
          navigate('/login');
          return;
        }
        setErr('Unable to load profile. Check your connection or try again.');
        console.error('Profile error', e);
      } finally {
        setLoading(false);
      }
    })();
  }, [navigate]);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  // Copy email to clipboard with small feedback
  const handleCopyEmail = async () => {
    if (!user?.email) return;
    try {
      await navigator.clipboard.writeText(user.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
      alert('Copy not supported on this browser');
    }
  };

  // Local "save" (client-only) to demonstrate interactivity. Replace with real API PATCH when available.
  const handleSave = async () => {
    setSaving(true);
    try {
      const updated = { ...user, name: form.name, phone: form.phone };
      setUser(updated);
      try {
        const stored = localStorage.getItem('user');
        if (stored) localStorage.setItem('user', JSON.stringify(updated));
      } catch {}
      setEditing(false);
    } catch (e) {
      console.error('Save failed', e);
      alert('Save failed. Server update not implemented.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="animate-pulse text-center">
          <div className="w-48 h-48 rounded-full bg-white/10 mx-auto mb-6" />
          <div className="text-lg">Loading profile...</div>
        </div>
      </div>
    );
  }

  if (err) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white p-4">
        <div className="max-w-md text-center">
          <p className="mb-4">{err}</p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-white text-black rounded-md"
            >
              Retry
            </button>
            <button onClick={() => navigate('/login')} className="px-4 py-2 border border-white rounded-md">
              Go to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  // small safe helper for avatar initial
  const avatarInitial = (() => {
    const source = user?.name || user?.email || 'U';
    return source && typeof source === 'string' && source.length > 0 ? source.charAt(0).toUpperCase() : 'U';
  })();

  // UI: black & white card with subtle animations
  return (
    <div className="min-h-screen bg-black text-white p-6 flex items-center justify-center">
      <style>{`
        .card-appear { animation: cardIn 420ms cubic-bezier(.2,.9,.2,1) both; }
        @keyframes cardIn { from { opacity: 0; transform: translateY(10px) scale(.995); } to { opacity:1; transform: translateY(0) scale(1); } }
        .avatar-bob { animation: bob 6s ease-in-out infinite; }
        @keyframes bob { 0%{transform:translateY(0)}50%{transform:translateY(-6px)}100%{transform:translateY(0)} }
      `}</style>

      <div className="w-full max-w-3xl card-appear">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm shadow-lg">
          {/* Header graphic */}
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-r from-white/6 via-white/3 to-white/6 blur-sm pointer-events-none" />

          <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start">
            {/* Avatar & actions */}
            <div className="flex-shrink-0 flex flex-col items-center gap-4">
              <div className="w-28 h-28 rounded-full bg-white flex items-center justify-center text-black text-3xl font-bold avatar-bob shadow-md">
                {avatarInitial}
              </div>

              <div className="flex flex-col gap-2 items-center">
                <button
                  onClick={handleCopyEmail}
                  className="px-3 py-2 rounded-md bg-white text-black text-sm hover:scale-[1.02] transition"
                >
                  {copied ? 'Copied' : 'Copy Email'}
                </button>

                <button
                  onClick={handleLogout}
                  className="px-3 py-2 rounded-md border border-white/20 text-sm hover:bg-white/10 transition"
                >
                  Logout
                </button>
              </div>
            </div>

            {/* Details */}
            <div className="flex-1">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">{user?.name || '—'}</h1>
                  <p className="text-sm text-white/70 mt-1">{user?.role ? user.role.toUpperCase() : 'SHOPKEEPER'}</p>
                </div>

                <div className="ml-auto">
                  {!editing ? (
                    <button
                      onClick={() => setEditing(true)}
                      className="px-3 py-1 rounded-md bg-white text-black hover:scale-[1.02] transition"
                      title="Edit profile"
                    >
                      Edit
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={handleSave}
                        disabled={saving}
                        className="px-3 py-1 rounded-md bg-white text-black hover:scale-[1.02] transition"
                      >
                        {saving ? 'Saving...' : 'Save'}
                      </button>
                      <button
                        onClick={() => {
                          setEditing(false);
                          setForm({ name: user.name || '', phone: user.phone || '' });
                        }}
                        className="px-3 py-1 rounded-md border border-white/20"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Email */}
                <div className="bg-white/3 border border-white/5 rounded-lg p-4">
                  <div className="text-xs text-white/60">Email</div>
                  <div className="font-medium mt-1 break-words">{user?.email}</div>
                </div>

                {/* Phone */}
                <div className="bg-white/3 border border-white/5 rounded-lg p-4">
                  <div className="text-xs text-white/60">Phone</div>
                  {!editing ? (
                    <div className="font-medium mt-1">{user?.phone || '—'}</div>
                  ) : (
                    <input
                      value={form.phone}
                      onChange={(e) => setForm((s) => ({ ...s, phone: e.target.value }))}
                      className="mt-1 w-full bg-transparent outline-none border-b border-white/10 py-1 px-1"
                      placeholder="Phone number"
                    />
                  )}
                </div>

                {/* Member since */}
                <div className="bg-white/3 border border-white/5 rounded-lg p-4">
                  <div className="text-xs text-white/60">Member since</div>
                  <div className="font-medium mt-1">
                    {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}
                  </div>
                </div>

                {/* Custom notes / shop name */}
                <div className="bg-white/3 border border-white/5 rounded-lg p-4">
                  <div className="text-xs text-white/60">Shop name</div>
                  {!editing ? (
                    <div className="font-medium mt-1">{user?.shopName || '—'}</div>
                  ) : (
                    <input
                      value={form.name}
                      onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
                      className="mt-1 w-full bg-transparent outline-none border-b border-white/10 py-1 px-1"
                      placeholder="Your name or shop name"
                    />
                  )}
                </div>
              </div>

              <div className="mt-6">
                <p className="text-sm text-white/60">
                  This profile viewer is interactive: you can edit fields locally (Save updates the UI). To persist edits on the server, implement a PATCH endpoint (e.g. PATCH /api/auth/me) that accepts.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Small footer actions */}
        <div className="mt-6 text-center text-sm text-white/60">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="underline"
          >
            Back to top
          </button>
        </div>
      </div>
    </div>
  );
}