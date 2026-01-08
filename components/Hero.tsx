
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-[105vh] w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2070" 
          alt="Restaurant Ambiance" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="relative z-10 text-center px-6">
        <h2 className="text-amber-400 text-sm md:text-base font-medium tracking-[0.3em] uppercase mb-4 animate-fade-in">
          Fine Dining Experience
        </h2>
        <h1 className="text-white text-3xl md:text-6xl font-serif mb-8 leading-tight max-w-3xl mx-auto">
          The Art of Exceptional <span className="italic">Flavors</span>
        </h1>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <a 
            href="#menu" 
            className="px-8 py-3.5 bg-amber-500 hover:bg-amber-600 text-white font-bold tracking-widest uppercase transition-all rounded-sm shadow-xl text-sm"
          >
            Explore Menu
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-px h-10 bg-gradient-to-b from-white/80 to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
