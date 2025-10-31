import React from 'react';
import { Link } from 'react-router-dom';
import teamA from '../images/Diksha.jpg';
import teamB from '../images/joshi.jpg';
import teamC from '../images/pasalkar.png';
import teamD from '../images/sanika.jpg';
import teamE from '../images/ashish.jpg';

export default function About() {
  const teamMembers = [
    { name: 'Diksha Ghodekar', role: 'Database Manager', photo: teamA, linkedin: 'https://linkedin.com/in/diksha-ghodekar-160b2138b' },
    { name: 'Pratam Joshi', role: 'Business Analyst', photo: teamB, linkedin: 'https://linkedin.com/in/pratam-joshi' },
    { name: 'Shantanu Pasalkar', role: 'Lead Interior Designer', photo: teamC, linkedin: 'https://linkedin.com/in/shantanu-pasalkar-363859349' },
    { name: 'Sanika Daundakar', role: 'Project Manager', photo: teamD, linkedin: 'https://linkedin.com/in/sanika-daundkar-875423315' },
    { name: 'Ashish Shinde', role: 'Working On Company', photo: teamE, linkedin: 'https://linkedin.com/in/ashishshinde13' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section
        className="relative h-[36vh] md:h-[42vh] lg:h-[48vh] overflow-hidden flex items-center"
        aria-label="SetupSphere — About"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop')",
            filter: 'brightness(0.65)',
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/40" aria-hidden="true" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            About SetupSphere
          </h1>
          <p className="text-white/90 mt-3 max-w-3xl mx-auto text-sm sm:text-base">
            One-stop platform that helps shop owners set up shops, cafés, salons, and hotels — fast,
            affordable, and with trusted professionals.
          </p>
        </div>
      </section>

      {/* Mission & Summary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl font-semibold text-slate-800 mb-4">Our mission</h2>
            <p className="text-slate-600 leading-relaxed">
              SetupSphere is a one-stop platform that helps shop owners easily set up their shops,
              cafés, salons, and hotels with all essential services — from electricians, painters, and
              carpenters to furniture, interior design, and branding. We aim to make shop setup simple,
              affordable, and fast with quality materials, trusted professionals, EMI options, and warranty
              support.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-block px-5 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-medium shadow"
              >
                Free Consultation
              </Link>
              <Link
                to="/products"
                className="inline-block px-5 py-3 border border-slate-200 hover:bg-slate-100 rounded-lg text-slate-700 font-medium"
              >
                Browse Products
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-white shadow-sm flex items-start gap-4">
              <svg className="w-8 h-8 text-teal-600 flex-shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M12 2v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M5 8l7 6 7-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M19 16v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div>
                <h4 className="font-semibold text-slate-800">Quality materials</h4>
                <p className="text-sm text-slate-500">We source durable products and vetted suppliers for long-lasting results.</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white shadow-sm flex items-start gap-4">
              <svg className="w-8 h-8 text-teal-600 flex-shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M3 7h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M6 7v10a2 2 0 002 2h8a2 2 0 002-2V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M9 11h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <div>
                <h4 className="font-semibold text-slate-800">Trusted professionals</h4>
                <p className="text-sm text-slate-500">Contractors and installers are background-checked and rated by customers.</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white shadow-sm flex items-start gap-4">
              <svg className="w-8 h-8 text-teal-600 flex-shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M12 8v4l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div>
                <h4 className="font-semibold text-slate-800">EMI options</h4>
                <p className="text-sm text-slate-500">Flexible payment plans to make setup affordable for all budgets.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 bg-white rounded-xl shadow-sm text-center">
            <div className="text-3xl mb-3">💡</div>
            <h5 className="font-semibold text-slate-800">All-in-one packages</h5>
            <p className="text-sm text-slate-500 mt-2">Everything you need under one roof — design to installation.</p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow-sm text-center">
            <div className="text-3xl mb-3">🛠️</div>
            <h5 className="font-semibold text-slate-800">Trusted teams</h5>
            <p className="text-sm text-slate-500 mt-2">Vetted contractors and project managers for a smooth delivery.</p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow-sm text-center">
            <div className="text-3xl mb-3">💳</div>
            <h5 className="font-semibold text-slate-800">EMI & financing</h5>
            <p className="text-sm text-slate-500 mt-2">Pay over time with easy EMI plans and transparent terms.</p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow-sm text-center">
            <div className="text-3xl mb-3">🛡️</div>
            <h5 className="font-semibold text-slate-800">Warranty & support</h5>
            <p className="text-sm text-slate-500 mt-2">Warranty-backed installations and reliable after-sales care.</p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h3 className="text-xl font-semibold text-slate-800 mb-6 text-center">How SetupSphere works</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 bg-white rounded-xl shadow-sm text-center">
            <div className="w-12 h-12 mx-auto rounded-full bg-teal-50 text-teal-600 flex items-center justify-center font-bold mb-4">1</div>
            <h4 className="font-semibold text-slate-800 mb-2">Tell us your needs</h4>
            <p className="text-sm text-slate-500">Select your type of shop and share dimensions or photos.</p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow-sm text-center">
            <div className="w-12 h-12 mx-auto rounded-full bg-teal-50 text-teal-600 flex items-center justify-center font-bold mb-4">2</div>
            <h4 className="font-semibold text-slate-800 mb-2">Choose a package</h4>
            <p className="text-sm text-slate-500">Pick a ready package or customize with our consultants.</p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow-sm text-center">
            <div className="w-12 h-12 mx-auto rounded-full bg-teal-50 text-teal-600 flex items-center justify-center font-bold mb-4">3</div>
            <h4 className="font-semibold text-slate-800 mb-2">Schedule installation</h4>
            <p className="text-sm text-slate-500">We coordinate the team and deliver on time.</p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow-sm text-center">
            <div className="w-12 h-12 mx-auto rounded-full bg-teal-50 text-teal-600 flex items-center justify-center font-bold mb-4">4</div>
            <h4 className="font-semibold text-slate-800 mb-2">After-sales & warranty</h4>
            <p className="text-sm text-slate-500">Get warranty support and ongoing service options.</p>
          </div>
        </div>
      </section>

      {/* Team members */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h3 className="text-2xl font-semibold text-slate-800 mb-6 text-center">Meet the team</h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {teamMembers.map((m) => (
            <div
              key={m.name}
              className="bg-white rounded-xl shadow-sm overflow-hidden text-center p-4 transform transition hover:-translate-y-1"
            >
              <div className="w-full flex justify-center">
                <div className="w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border border-slate-100 shadow-sm">
                  <img src={m.photo} alt={m.name} className="w-full h-full object-cover" />
                </div>
              </div>

              <div className="mt-4">
                <div className="font-semibold text-slate-800">{m.name}</div>
                <div className="text-sm text-slate-500">{m.role}</div>

                <div className="mt-3 flex items-center justify-center gap-2">
                  <a
                    href={m.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-full text-sm hover:bg-blue-100"
                    aria-label={`Open ${m.name} on LinkedIn`}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M16 8a6 6 0 016 6v6h-4v-6a2 2 0 00-4 0v6h-4v-12h4v2a4 4 0 014-0z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                      <rect x="2" y="7" width="4" height="12" rx="1" stroke="currentColor" strokeWidth="1.2"/>
                      <circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="1.2"/>
                    </svg>
                    <span className="hidden sm:inline">LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 text-white p-8 md:p-12 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-2xl font-semibold">Ready to setup your shop?</h4>
            <p className="text-sm text-white/90 mt-2">Request a free consultation and get a tailored plan and quote.</p>
          </div>
          <div className="flex gap-3">
            <Link to="/contact" className="px-6 py-3 bg-white text-teal-700 rounded-lg font-semibold shadow hover:opacity-95">
              Get consultation
            </Link>
            <Link to="/products" className="px-6 py-3 border border-white/40 rounded-lg text-white/90 hover:bg-white/10">
              View packages
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
