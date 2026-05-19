
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className={`text-2xl font-serif font-bold ${isScrolled ? 'text-coffee' : 'text-white'}`}>
          ROTI NOH
        </div>
        <div className={`hidden md:flex space-x-8 font-medium ${isScrolled ? 'text-gray-700' : 'text-white/90'}`}>
          <a href="#home" className="hover:text-coffee transition-colors">Home</a>
          <a href="#about" className="hover:text-coffee transition-colors">Tentang</a>
          <a href="#menu" className="hover:text-coffee transition-colors">Menu</a>
          <a href="#contact" className="hover:text-coffee transition-colors">Kontak</a>
        </div>
        <a 
          href="#menu" 
          className={`px-6 py-2 rounded-full transition-all ${
            isScrolled 
              ? 'bg-coffee text-white hover:bg-opacity-90' 
              : 'bg-cream text-coffee hover:bg-white'
          }`}
        >
          Pesan Sekarang
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
