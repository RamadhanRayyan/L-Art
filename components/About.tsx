
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2 relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-amber-100 rounded-full z-0"></div>
            <img 
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=1000" 
              alt="Our Chef" 
              className="relative z-10 w-full rounded-sm shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute -bottom-6 -right-6 bg-stone-900 text-white p-8 z-20 shadow-xl">
              <p className="font-serif text-3xl italic">Est. 1998</p>
            </div>
          </div>
          
          <div className="w-full lg:w-1/2">
            <span className="text-amber-600 font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-8 leading-tight">
              Crafting Culinary Masterpieces with <span className="italic">Passion</span>
            </h2>
            <p className="text-stone-600 leading-relaxed mb-6 text-lg">
              At L'Art Culinaire, we believe that dining is more than just a meal; it's a sensory journey. Founded by Chef Marcus Vane, our kitchen combines traditional techniques with modern innovation to bring you the finest seasonal ingredients.
            </p>
            <p className="text-stone-600 leading-relaxed mb-10 text-lg">
              Every dish that leaves our kitchen is a testament to our commitment to excellence. We source locally, think globally, and serve with heart. Join us for an evening of elegance and flavor.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-stone-100">
              <div>
                <h4 className="text-3xl font-serif text-stone-900 mb-1">25+</h4>
                <p className="text-stone-500 uppercase tracking-widest text-xs font-semibold">Years of Excellence</p>
              </div>
              <div>
                <h4 className="text-3xl font-serif text-stone-900 mb-1">3</h4>
                <p className="text-stone-500 uppercase tracking-widest text-xs font-semibold">Michelin Stars</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
