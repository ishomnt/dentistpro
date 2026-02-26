import { MessageCircle } from 'lucide-react';
import React from 'react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="fade-in">
          <span className="inline-block px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
            Premium Dental Care
          </span>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Senyum Sehat Dimulai dari <span className="text-blue-600">Sini.</span>
          </h1>
          <p className="text-lg text-slate-500 mb-10 max-w-lg leading-relaxed">
            Pengalaman perawatan gigi kelas dunia dengan teknologi terkini dan pendekatan personal yang nyaman untuk seluruh keluarga Anda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#booking" className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-center hover:bg-blue-700 transition-all transform hover:-translate-y-1">
              Mulai Konsultasi
            </a>
            <a 
              href="#" 
              className="border border-slate-200 bg-white text-slate-700 px-8 py-4 rounded-2xl font-bold text-center flex items-center justify-center gap-2 hover:bg-slate-50 transition"
            >
              <MessageCircle /> WhatsApp
            </a>
          </div>
        </div>
        <div className="relative fade-in delay-200">
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-50 rounded-full blur-3xl opacity-50"></div>
          <img 
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800" 
            alt="Clinic Interior" 
            className="rounded-4xl shadow-2xl grayscale-20 hover:grayscale-0 transition duration-700"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;