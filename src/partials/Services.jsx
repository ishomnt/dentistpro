import { ShieldCheck, Smile, Sparkles } from 'lucide-react';
import React from 'react';

const servicesData = [
  {
    icon: <Sparkles />,
    title: "Esthetic Whitening",
    description: "Mencerahkan senyum Anda hingga 8 tingkat lebih putih dalam satu kunjungan singkat."
  },
  {
    icon: <Smile />,
    title: "Orthodontic (Behel)",
    description: "Pilihan behel metal, keramik, hingga Invisalign (behel transparan) untuk merapikan gigi."
  },
  {
    icon: <ShieldCheck />,
    title: "Pembersihan Karang",
    description: "Scaling mendalam untuk menjaga kesehatan gusi dan mencegah masalah gigi kronis."
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Layanan Spesialis Kami</h2>
          <p className="text-slate-500">Kami menyediakan solusi lengkap untuk kesehatan dan estetika gigi Anda dengan standar medis internasional.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <div key={index} className="group p-10 bg-slate-50 rounded-[2.5rem] border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-xl transition-all duration-500">
              <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-8 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-slate-500 leading-relaxed mb-6">{service.description}</p>
              <a href="#" className="text-blue-600 font-semibold flex items-center gap-2 group-hover:gap-4 transition-all italic">
                Pelajari <i data-lucide="arrow-right" className="w-4 h-4"></i>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;