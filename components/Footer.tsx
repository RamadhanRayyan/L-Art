
import React from 'react';
import { NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-950 text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-serif font-bold mb-6 tracking-tighter">L'ART CULINAIRE</h2>
            <p className="text-stone-500 max-w-sm mb-8 leading-relaxed">
              Experience the symphony of taste and elegance. Our mission is to provide an unforgettable culinary journey for every guest.
            </p>
            <div className="flex space-x-4">
              {['Facebook', 'Instagram', 'Twitter'].map(social => (
                <a key={social} href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-amber-500 hover:text-stone-900 transition-all">
                  <span className="sr-only">{social}</span>
                  <div className="w-2 h-2 bg-current rounded-full"></div>
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-amber-500 mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <a href={link.href} className="text-stone-400 hover:text-white transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-amber-500 mb-6">Newsletter</h4>
            <p className="text-stone-500 text-sm mb-6">Subscribe to get updates on seasonal menus and special events.</p>
            <div className="flex border-b border-white/20 pb-2">
              <input type="email" placeholder="Your email" className="bg-transparent w-full focus:outline-none text-sm" />
              <button className="text-amber-500 font-bold text-xs uppercase tracking-widest">Join</button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center text-stone-600 text-xs tracking-widest uppercase font-semibold">
          <p>&copy; {new Date().getFullYear()} L'Art Culinaire. All rights reserved.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
