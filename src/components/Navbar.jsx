import { Smile } from 'lucide-react';
import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      id="navbar" 
      className={`fixed w-full z-40 transition-all duration-300 ${
        scrolled ? 'glass shadow-sm py-4' : 'py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-blue-500 font-bold text-xl">
            <Smile />
          </div>
          <span className="text-xl font-bold tracking-tight">
            DENTIST<span className="text-blue-600">PRO</span>
          </span>
        </div>
        <div className="hidden md:flex space-x-8 font-medium text-sm uppercase tracking-wider">
          <a href="#about" className="hover:text-blue-600 transition">Tentang</a>
          <a href="#services" className="hover:text-blue-600 transition">Layanan</a>
          <a href="#doctors" className="hover:text-blue-600 transition">Dokter</a>
          <a href="#contact" className="hover:text-blue-600 transition">Kontak</a>
        </div>
        <a 
          href="#booking" 
          className="bg-blue-600 text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-blue-700 transition shadow-md">
          Booking Sekarang
        </a>
      </div>
    </nav>
  );
};

export default Navbar;