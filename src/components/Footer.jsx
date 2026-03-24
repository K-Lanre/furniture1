import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black/80 border-t border-gray-900 pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        {/* Brand */}
        <div className="flex flex-col space-y-4">
          <h2 className="text-3xl font-serif text-gold tracking-widest uppercase">
            Furniture Co.
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
            Bespoke interiors and made-to-measure luxury furniture for discerning tastes. Crafted with precision in Lagos, delivered globally.
          </p>
          <div className="flex space-x-4 pt-4">
            <a href="#" className="text-gray-400 hover:text-gold transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-gold transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-gold transition-colors">
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col">
          <h3 className="text-white text-lg font-medium mb-6 uppercase tracking-wider">Explore</h3>
          <ul className="space-y-3">
            <li><Link to="/portfolio" className="text-gray-400 hover:text-gold transition-colors text-sm">Portfolio</Link></li>
            <li><Link to="/products" className="text-gray-400 hover:text-gold transition-colors text-sm">Collections</Link></li>
            <li><Link to="/services" className="text-gray-400 hover:text-gold transition-colors text-sm">Services</Link></li>
            <li><Link to="/about" className="text-gray-400 hover:text-gold transition-colors text-sm">Our Story</Link></li>
            <li><Link to="/blog" className="text-gray-400 hover:text-gold transition-colors text-sm">Journal</Link></li>
          </ul>
        </div>

        {/* Contact Minimal */}
        <div className="flex flex-col">
          <h3 className="text-white text-lg font-medium mb-6 uppercase tracking-wider">Contact</h3>
          <ul className="space-y-4">
            <li className="flex items-start space-x-3">
              <MapPin size={18} className="text-gold mt-1 flex-shrink-0" />
              <span className="text-gray-400 text-sm">14 Luxury Avenue, Victoria Island<br/>Lagos, Nigeria</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={18} className="text-gold flex-shrink-0" />
              <span className="text-gray-400 text-sm">+234 800 LUXURY</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={18} className="text-gold flex-shrink-0" />
              <span className="text-gray-400 text-sm">inquiries@furnitureco.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center">
        <p className="text-center md:text-left text-gray-500 text-xs">
          © {currentYear} Furniture Co. Lagos, Nigeria. All rights reserved.
        </p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <Link to="#" className="text-gray-500 hover:text-white text-xs transition-colors">Privacy Policy</Link>
          <Link to="#" className="text-gray-500 hover:text-white text-xs transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
