
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <span className="text-amber-600 font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Visit Us</span>
          <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-8">Contact Us</h2>
          <p className="text-stone-600 text-lg leading-relaxed">
            We are located in the heart of the city's Gastronomy District. Whether you have a question about our menu or wish to discuss a private event, we'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
          <div className="text-center p-8 bg-stone-50 rounded-sm hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
              <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </div>
            <h4 className="font-bold text-stone-900 mb-3 uppercase tracking-widest text-sm">Location</h4>
            <p className="text-stone-600 text-sm">123 Culinary Ave, Gastronomy District<br />New York, NY 10001</p>
          </div>

          <div className="text-center p-8 bg-stone-50 rounded-sm hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
              <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            </div>
            <h4 className="font-bold text-stone-900 mb-3 uppercase tracking-widest text-sm">Reservations & Inquiries</h4>
            <p className="text-stone-600 text-sm">+1 (212) 555-0198<br />hello@lartculinaire.com</p>
          </div>

          <div className="text-center p-8 bg-stone-50 rounded-sm hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
              <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <h4 className="font-bold text-stone-900 mb-3 uppercase tracking-widest text-sm">Opening Hours</h4>
            <p className="text-stone-600 text-sm">Tue - Sun: 5:00 PM - 11:00 PM<br />Monday: Closed</p>
          </div>
        </div>

        <div className="w-full h-96 bg-stone-100 rounded-sm overflow-hidden shadow-inner">
           {/* Map placeholder */}
           <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=2000" alt="Location Map" className="w-full h-full object-cover grayscale opacity-60 hover:opacity-80 transition-opacity duration-700" />
        </div>
      </div>
    </section>
  );
};

export default Contact;
