import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const heroImages = [
    'https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=1800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1800&auto=format&fit=crop',
  ];

  const serviceList = [
    { id: 'clothing', title: 'Clothing Store', icon: 'src/images/clothing.jpg', href: 'src/images/clothing.jpg' },
    { id: 'cafe', title: 'Cafe & Hotel', icon: 'src/images/cafe.jpg', href: 'src/images/cafe.jpg' },
    { id: 'beauty', title: 'Salon & Beauty Parlour ', icon: 'src/images/salon.jpg', href: 'src/images/salon.jpg' },
    { id: 'grocery', title: 'Electronics & Mobile Shopee', icon: 'src/images/electronics.jpg', href: 'src/images/electronics.jpg' },
  ]; 

  const rightImages = [
    'src/images/image1.jpg',
    'src/images/image2.jpg',
    'src/images/image3.jpg',
    'src/images/image4.jpg',
  ];

  const recentProjects = [
    { id: 'p1', title: 'Chic Cafe - Downtown', img: 'src/images/image5.jpg' },
    { id: 'p2', title: 'Hotel Refresh - Citypark', img: 'src/images/image6.jpg' },
    { id: 'p3', title: 'Corner Salon - Uptown', img: 'src/images/image7.jpg' },
    { id: 'p4', title: 'Luxury Counter Clothing', img: 'src/images/image8.jpg' },
  ];

  const autoAdvanceMs = 5000;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    heroImages.forEach((src) => new Image().src = src);
  }, [heroImages]);

  useEffect(() => {
    if (paused) {
      if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null; }
      return;
    }
    intervalRef.current = setInterval(() => setIndex(i => (i + 1) % heroImages.length), autoAdvanceMs);
    return () => { if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null; } };
  }, [paused, heroImages.length]);

  const scrollerRef = useRef(null);
  const scrollBy = (dir = 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const offset = el.clientWidth * 0.6 * dir;
    el.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* HERO - Full width optimized for desktop */}
      <section
        className="relative h-[80vh] overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="absolute inset-0">
          {heroImages.map((src, i) => {
            const active = i === index;
            return (
              <div
                key={i}
                className={`absolute inset-0 transition-opacity duration-900 ease-out ${active ? 'opacity-100 z-20' : 'opacity-0 z-10 pointer-events-none'}`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${src})`,
                    filter: 'brightness(0.55) contrast(0.95)',
                    animation: active ? `heroPan ${autoAdvanceMs / 1000}s ease-in-out` : 'none',
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/70" />
              </div>
            );
          })}
        </div>

        <div className="relative z-30 flex items-center justify-center h-full px-8">
          <div className="max-w-6xl text-center w-full">
            <h1 className="text-white text-5xl lg:text-7xl font-extrabold leading-tight drop-shadow-[0_6px_18px_rgba(0,0,0,0.6)]">
              One stop 360° shop setup for your business
            </h1>
            <p className="text-white/90 mt-6 text-xl max-w-3xl mx-auto leading-relaxed">
              Furniture, lights, glass, counters and more — everything to launch your store at the best price.
            </p>

            <div className="mt-12 flex items-center justify-center gap-6">
              <Link to="/products" className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-semibold text-lg transition transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
                Shop Now
              </Link>
              <Link to="/about" className="px-6 py-4 border border-white/30 text-white/90 rounded-lg text-base hover:bg-white/10 transition">
                Learn More
              </Link>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes heroPan {
            0% { transform: scale(1.02); background-position: 20% 50%; }
            50% { transform: scale(1.06); background-position: 80% 50%; }
            100% { transform: scale(1.02); background-position: 20% 50%; }
          }
        `}</style>
      </section>

      {/* SERVICES - Optimized for desktop */}
      <section className="w-full px-8 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-12 items-start">
            <div className="xl:col-span-2">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-4xl font-bold text-slate-800">Our Services</h2>
                <p className="text-lg text-slate-600">Choose your shop category</p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {serviceList.map((s) => (
                  <Link 
                    key={s.id} 
                    to={s.href} 
                    className="group block rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-8 flex items-center gap-6 border border-slate-100"
                  >
                    <div className="w-20 h-20 rounded-xl bg-slate-100 flex items-center justify-center overflow-hidden group-hover:bg-teal-50 transition-colors">
                      <img src={s.icon} alt={s.title} className="w-12 h-12 object-contain" />
                    </div>
                    <div className="flex-1">
                      <div className="text-2xl font-semibold text-slate-800 group-hover:text-teal-600 transition-colors">{s.title}</div>
                      <div className="text-base text-slate-500 mt-2">Complete packages for quick setup</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <aside className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                {rightImages.slice(0, 4).map((src, i) => (
                  <div key={i} className="rounded-xl overflow-hidden bg-slate-100 h-36 shadow-md hover:shadow-lg transition-shadow">
                    <img src={src} alt={`thumb-${i}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                  </div>
                ))}
              </div>

              <div>
                <button 
                  onClick={() => window.location.href = '/contact'} 
                  className="w-full rounded-xl bg-teal-500 hover:bg-teal-600 text-white px-6 py-4 font-semibold text-lg transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl"
                >
                  Free Consultation
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* RECENT PROJECTS - Optimized for desktop */}
      <section className="w-full px-8 py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 flex items-center justify-between">
            <h3 className="text-4xl font-bold text-slate-800">Recent Projects</h3>
            <div className="text-lg text-slate-500">Latest installations & fitouts</div>
          </div>

          <div className="relative">
            <div className="flex gap-8 overflow-x-auto no-scrollbar py-4" ref={scrollerRef}>
              {recentProjects.map((p) => (
                <article 
                  key={p.id} 
                  className="flex-shrink-0 w-96 rounded-2xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="relative h-64">
                    <img src={p.img} alt={p.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute left-0 bottom-0 right-0 p-6 text-white">
                      <div className="text-xl font-bold">{p.title}</div>
                      <div className="text-white/80 mt-2">View Case Study →</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="flex justify-center mt-8 gap-4">
              <button 
                onClick={() => scrollBy(-1)} 
                className="w-14 h-14 rounded-full bg-white shadow-lg hover:shadow-xl hover:bg-slate-50 text-gray-800 text-2xl font-bold transition-all"
              >
                ‹
              </button>
              <button 
                onClick={() => scrollBy(1)} 
                className="w-14 h-14 rounded-full bg-white shadow-lg hover:shadow-xl hover:bg-slate-50 text-gray-800 text-2xl font-bold transition-all"
              >
                ›
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US - Optimized for desktop */}
      <section className="w-full px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-12 flex flex-col items-center text-center">
            <h2 className="text-5xl font-bold mb-6 text-slate-800">Why Choose Us?</h2>
            <p className="text-xl text-slate-600 max-w-4xl leading-relaxed mb-4">
              We offer complete shop setup solutions — furniture, lighting, glasswork, counters, and decor — 
              all from a single platform. Our products are durable, affordable, and professionally installed, 
              helping you launch your dream store faster and smarter. 
            </p>

            {/* Feature cards - 3 columns for perfect desktop layout */}
            <div className="grid grid-cols-3 gap-8 mt-16 w-full">
              
              {/* Card 1 - Affordable Packages */}
              <div className="bg-slate-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                <div 
                  className="h-64 w-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: `url(src/images/image12.jpg)` }}
                />
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4 text-teal-600">Affordable Packages</h3>
                  <p className="text-base text-slate-600 leading-relaxed">
                    Get everything for your store at unbeatable prices with no hidden costs.
                  </p>
                </div>
              </div>

              {/* Card 2 - Setup on Time */}
              <div className="bg-slate-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                <div 
                  className="h-64 w-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: `url(src/images/image13.jpg)` }}
                />
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4 text-teal-600">Setup on Time</h3>
                  <p className="text-base text-slate-600 leading-relaxed">
                    We guarantee timely completion of your store setup without compromising quality.
                  </p>
                </div>
              </div>

              {/* Card 3 - Quality Material & Tools */}
              <div className="bg-slate-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                <div 
                  className="h-64 w-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: `url(src/images/image14.jpg)` }}
                />
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4 text-teal-600">Quality Material & Tools</h3>
                  <p className="text-base text-slate-600 leading-relaxed">
                    Premium materials and professional tools ensure long-lasting store fixtures.
                  </p>
                </div>
              </div>

              {/* Card 4 - EMI Option */}
              <div className="bg-slate-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                <div 
                  className="h-64 w-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: `url(src/images/image10.jpg)` }}
                />
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4 text-teal-600">EMI Option</h3>
                  <p className="text-base text-slate-600 leading-relaxed">
                    Flexible payment options with easy EMI plans to make your investment manageable.
                  </p>
                </div>
              </div>

              {/* Card 5 - Warranty Option */}
              <div className="bg-slate-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                <div 
                  className="h-64 w-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: `url(src/images/image11.jpg)` }}
                />
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4 text-teal-600">Warranty Option</h3>
                  <p className="text-base text-slate-600 leading-relaxed">
                    Comprehensive warranty coverage on all products and installations for your peace of mind.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}