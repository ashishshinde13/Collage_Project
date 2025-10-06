import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-slate-900 to-slate-800 text-white border-t border-slate-700">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                  <path d="M3 9h18v2H3z" fill="currentColor" />
                  <path d="M3 13h14v2H3z" fill="currentColor" />
                  <path d="M3 17h10v2H3z" fill="currentColor" />
                </svg>
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent">
                  SetupSphere
                </h3>
                <p className="text-slate-300 text-sm font-medium">Complete Shop Solutions</p>
              </div>
            </div>
            <p className="text-slate-400 text-lg leading-relaxed max-w-md">
              Your one-stop destination for complete shop setup solutions. From furniture to lighting, 
              glasswork to counters — we provide everything you need to launch your dream store.
            </p>
            
            {/* Contact Info */}
            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-3 text-slate-300">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-orange-500">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="currentColor" strokeWidth="2"/>
                  <path d="M15 10a3 3 0 11-6 0 3 3 0 016 0z" stroke="currentColor" strokeWidth="2"/>
                </svg>
                <span>123 Business Street, City, State 12345</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-orange-500">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="2"/>
                </svg>
                <span>+91 8421452047</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-orange-500">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="2"/>
                  <path d="M22 6l-10 7L2 6" stroke="currentColor" strokeWidth="2"/>
                </svg>
                <span>SetupSphere.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Quick Links</h4>
            <div className="space-y-3">
              <Link to="/" className="block text-slate-400 hover:text-orange-500 transition-colors duration-200 text-lg">
                Home
              </Link>
              <Link to="/products" className="block text-slate-400 hover:text-orange-500 transition-colors duration-200 text-lg">
                Products
              </Link>
              <Link to="/about" className="block text-slate-400 hover:text-orange-500 transition-colors duration-200 text-lg">
                About Us
              </Link>
              <Link to="/services" className="block text-slate-400 hover:text-orange-500 transition-colors duration-200 text-lg">
                Services
              </Link>
              <Link to="/contact" className="block text-slate-400 hover:text-orange-500 transition-colors duration-200 text-lg">
                Contact
              </Link>
            </div>
          </div>

          {/* Services & Social */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Our Services</h4>
            <div className="space-y-3 mb-8">
              <span className="block text-slate-400 text-lg">Shop Furniture</span>
              <span className="block text-slate-400 text-lg">Lighting Solutions</span>
              <span className="block text-slate-400 text-lg">Glass Work</span>
              <span className="block text-slate-400 text-lg">Counter Setup</span>
              <span className="block text-slate-400 text-lg">Complete Fitouts</span>
            </div>

            <h4 className="text-lg font-semibold mb-4 text-white">Follow Us</h4>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-12 h-12 rounded-xl bg-slate-700 hover:bg-orange-500 flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
                aria-label="Facebook"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="w-12 h-12 rounded-xl bg-slate-700 hover:bg-orange-500 flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
                aria-label="Instagram"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="w-12 h-12 rounded-xl bg-slate-700 hover:bg-orange-500 flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
                aria-label="LinkedIn"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="w-12 h-12 rounded-xl bg-slate-700 hover:bg-orange-500 flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
                aria-label="Twitter"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-slate-400 text-lg">
            © {new Date().getFullYear()} SetupSphere. All rights reserved.
          </div>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="text-slate-400 hover:text-orange-500 transition-colors duration-200 text-lg">
              Privacy Policy
            </a>
            <a href="#" className="text-slate-400 hover:text-orange-500 transition-colors duration-200 text-lg">
              Terms of Service
            </a>
            <a href="#" className="text-slate-400 hover:text-orange-500 transition-colors duration-200 text-lg">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}