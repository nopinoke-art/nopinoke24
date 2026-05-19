
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1549590143-d5855148a9d5?auto=format&fit=crop&q=80&w=1920" 
          alt="Coffee Bun Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center md:text-left">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-7xl text-white font-bold leading-tight mb-6">
            Roti Noh
          </h1>
          <p className="text-xl md:text-2xl text-cream/90 mb-10 font-light italic">
            "Kehangatan Aroma Kopi dalam Setiap Gigitan"
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center md:justify-start">
            <a 
              href="#menu" 
              className="px-8 py-4 bg-cream text-coffee font-semibold rounded-lg hover:bg-white transition-all transform hover:-translate-y-1 shadow-lg text-center"
            >
              Lihat Menu Kami
            </a>
            <a 
              href="#recommender" 
              className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-coffee transition-all transform hover:-translate-y-1 text-center"
            >
              Tanya AI Baker
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/50 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
