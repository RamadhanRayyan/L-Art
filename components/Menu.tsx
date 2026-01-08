
import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';

const Menu: React.FC = () => {
  const categories = ['All', 'Appetizer', 'Main', 'Dessert', 'Beverage'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-amber-600 font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Selection</span>
          <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6">Our Gourmet Menu</h2>
          
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-semibold tracking-widest uppercase transition-all ${
                  activeCategory === cat 
                    ? 'bg-stone-900 text-white shadow-lg' 
                    : 'bg-white text-stone-500 hover:bg-stone-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredItems.map((item) => (
            <div key={item.id} className="group bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 text-sm font-bold text-stone-900">
                  {item.price}
                </div>
              </div>
              <div className="p-8">
                <span className="text-amber-600 text-xs font-bold uppercase tracking-widest mb-2 block">{item.category}</span>
                <h3 className="text-xl font-serif text-stone-900 mb-3">{item.name}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">
                  {item.description}
                </p>
                <button className="mt-6 flex items-center text-stone-900 text-xs font-bold uppercase tracking-widest hover:text-amber-600 transition-colors">
                  Order Now
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
