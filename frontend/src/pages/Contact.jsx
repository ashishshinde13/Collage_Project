import React, { useState, useEffect } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [copied, setCopied] = useState(''); // which contact was copied

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(''), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  // Replace these with your real contact info
  const CONTACT_EMAIL = 'workizo2727@gmail.com';
  const CONTACT_PHONE = '+918421452047';
  const WHATSAPP_NUMBER = '918421452047'; // WhatsApp number without '+' for wa.me link

  // Open user's email client with prefilled subject/body
  function openEmailComposer(opts = {}) {
    const { subjectPrefix = 'Website inquiry', includeForm = true } = opts;
    const subject = `${subjectPrefix}${form.name ? ` — ${form.name}` : ''}`;
    const body = includeForm
      ? `Name: ${form.name || '-'}
Email: ${form.email || '-'}
Phone: ${form.phone || '-'}  

Message:
${form.message || '-'}

--- 
Sent from the website contact form.`
      : '';

    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Use location.href to open mail client; fallback to window.open
    try {
      window.location.href = mailto;
    } catch {
      window.open(mailto, '_blank');
    }
  }

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Valid email is required';
    if (!form.message.trim()) e.message = 'Please enter a message';
    return e;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    setSuccess('');
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    try {
      setSubmitting(true);
      const payload = { name: form.name, email: form.email, phone: form.phone, message: form.message };
      // call your backend to send WhatsApp
      await fetch('/api/send-whatsapp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      setSuccess('Thanks — your message was sent (we also notified via WhatsApp).');
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      console.error(err);
      setSuccess('Message saved but WhatsApp notify failed.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopy(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
    } catch (err) {
      // fallback
      setCopied(label);
      console.warn('Clipboard failed', err);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <style>{`
        @keyframes slideInUp {
          from { transform: translateY(12px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes pulseIcon {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
        .slide-in { animation: slideInUp 420ms cubic-bezier(.2,.9,.2,1) both; }
        .pulse-slow { animation: pulseIcon 2.2s ease-in-out infinite; }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800">Contact SetupSphere</h1>
          <p className="mt-2 text-slate-600">Questions, quotes or urgent fitout requests — reach out via email, phone, WhatsApp or the form below.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Contact cards */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white rounded-2xl p-6 shadow-sm slide-in">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center pulse-slow">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <rect x="2" y="4" width="20" height="16" rx="3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800">Email</h3>
                  <p className="text-sm text-slate-500 mt-1">{CONTACT_EMAIL}</p>
                  <div className="mt-3 flex gap-2">
                    {/* Native mailto link (uses current form values) */}
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                        'Inquiry for SetupSphere' + (form.name ? ` — ${form.name}` : '')
                      )}&body=${encodeURIComponent(
                        `Name: ${form.name || '-'}
Email: ${form.email || '-'}
Phone: ${form.phone || '-'}
 
Message:
${form.message || '-'}
 
--- 
Sent from the website contact form.`
                      )}`}
                      className="inline-flex items-center gap-2 px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-md text-sm"
                    >
                      Send email
                    </a>

                    <button
                      onClick={() => handleCopy(CONTACT_EMAIL, 'email')}
                      className="inline-flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-md text-sm"
                    >
                      {copied === 'email' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm slide-in" style={{ animationDelay: '60ms' }}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M22 16.92V20a1 1 0 01-1 1 19 19 0 01-8.63-2.6 19 19 0 01-6-6A19 19 0 013 3a1 1 0 011-1h3.09a1 1 0 01.96.74l.72 3a1 1 0 01-.27.9L6.7 9.7a12 12 0 006 6l1.06-1.06a1 1 0 01.9-.27l3 .72a1 1 0 01.74.96z" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800">Phone</h3>
                  <p className="text-sm text-slate-500 mt-1">{CONTACT_PHONE}</p>
                  <div className="mt-3 flex gap-2">
                    <a href={`tel:${CONTACT_PHONE}`} className="inline-flex items-center gap-2 px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-md text-sm">
                      Call
                    </a>
                    <button
                      onClick={() => handleCopy(CONTACT_PHONE, 'phone')}
                      className="inline-flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-md text-sm"
                    >
                      {copied === 'phone' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm slide-in" style={{ animationDelay: '120ms' }}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-green-50 text-green-600 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6A8.38 8.38 0 0111.5 3h.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800">WhatsApp</h3>
                  <p className="text-sm text-slate-500 mt-1">Chat with us on WhatsApp</p>
                  <div className="mt-3 flex gap-2">
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-3 py-2 bg-green-100 hover:bg-green-200 rounded-md text-sm"
                    >
                      Open WhatsApp
                    </a>
                    <button
                      onClick={() => handleCopy(`https://wa.me/${WHATSAPP_NUMBER}`, 'whatsapp')}
                      className="inline-flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-md text-sm"
                    >
                      {copied === 'whatsapp' ? 'Copied' : 'Copy Link'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {copied && (
              <div className="mt-4 text-sm text-teal-600 font-medium">
                {copied === 'email' && 'Email copied to clipboard'}
                {copied === 'phone' && 'Phone number copied'}
                {copied === 'whatsapp' && 'WhatsApp link copied'}
              </div>
            )}
          </div>

          {/* Form */}
          <div className="lg:col-span-2 slide-in" style={{ animationDelay: '180ms' }}>
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-800">Send us a message</h2>
              <p className="text-sm text-slate-500 mt-1">Tell us about your project and we'll get back with a quote.</p>

              <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700">Name</label>
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={`mt-1 block w-full rounded-md border px-3 py-2 bg-white text-slate-700 shadow-sm ${errors.name ? 'border-red-400' : 'border-slate-200'}`}
                    placeholder="Your full name"
                  />
                  {errors.name && <div className="text-xs text-red-500 mt-1">{errors.name}</div>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700">Email</label>
                  <input
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={`mt-1 block w-full rounded-md border px-3 py-2 bg-white text-slate-700 shadow-sm ${errors.email ? 'border-red-400' : 'border-slate-200'}`}
                    placeholder="you@example.com"
                  />
                  {errors.email && <div className="text-xs text-red-500 mt-1">{errors.email}</div>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700">Phone (optional)</label>
                  <input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="mt-1 block w-full rounded-md border px-3 py-2 bg-white text-slate-700 shadow-sm border-slate-200"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700">Preferred contact</label>
                  <select
                    value={form.preferred || ''}
                    onChange={(e) => setForm({ ...form, preferred: e.target.value })}
                    className="mt-1 block w-full rounded-md border px-3 py-2 bg-white text-slate-700 shadow-sm border-slate-200"
                  >
                    <option value="">Any</option>
                    <option value="email">Email</option>
                    <option value="phone">Phone</option>
                    <option value="whatsapp">WhatsApp</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700">Message</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    className={`mt-1 block w-full rounded-md border px-3 py-2 bg-white text-slate-700 shadow-sm ${errors.message ? 'border-red-400' : 'border-slate-200'}`}
                    placeholder="Briefly tell us about your project (dimensions, timeline, budget, etc.)"
                  />
                  {errors.message && <div className="text-xs text-red-500 mt-1">{errors.message}</div>}
                </div>

                <div className="md:col-span-2 flex items-center justify-between gap-4">
                  <div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-md shadow"
                    >
                      {submitting ? 'Sending...' : 'Send message'}
                    </button>
                    <button
                      type="button"
                      onClick={() => { setForm({ name: '', email: '', phone: '', message: '' }); setErrors({}); setSuccess(''); }}
                      className="ml-3 px-4 py-2 rounded-md border border-slate-200 text-sm hover:bg-slate-50"
                    >
                      Reset
                    </button>
                  </div>

                  <div>
                    {success ? (
                      <div className="text-sm text-teal-600 font-medium">{success}</div>
                    ) : (
                      <div className="text-sm text-slate-500">We typically reply within 24 hours.</div>
                    )}
                  </div>
                </div>
              </form>
            </div>

            {/* small FAQ / details */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl p-4 bg-white shadow-sm text-center">
                <div className="text-teal-600 font-semibold mb-2">Quick responses</div>
                <div className="text-sm text-slate-500">We prioritise urgent fitout requests.</div>
              </div>
              <div className="rounded-xl p-4 bg-white shadow-sm text-center">
                <div className="text-teal-600 font-semibold mb-2">EMI & financing</div>
                <div className="text-sm text-slate-500">Ask about EMI options when you contact us.</div>
              </div>
              <div className="rounded-xl p-4 bg-white shadow-sm text-center">
                <div className="text-teal-600 font-semibold mb-2">Warranty</div>
                <div className="text-sm text-slate-500">Installations include warranty options — ask our team.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
