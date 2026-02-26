import React from 'react';

const doctorsData = [
  {
    name: "drg. Sarah Anindita, Sp.Ort",
    specialty: "Spesialis Orthodonti",
    description: "Lulusan Universitas Indonesia, 10th+ Pengalaman.",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400",
    delay: ""
  },
  {
    name: "drg. Budi Raharjo, Sp.KG",
    specialty: "Spesialis Konservasi Gigi",
    description: "Ahli dalam restorasi estetik dan saraf gigi.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400",
    delay: "delay-100"
  }
];

const Doctors = () => {
  return (
    <section id="doctors" className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Tim Dokter Ahli Kami</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctorsData.map((doctor, index) => (
            <div key={index} className={`group fade-in ${doctor.delay}`}>
              <div className="relative overflow-hidden rounded-4xl mb-6">
                <img 
                  src={doctor.image} 
                  alt={doctor.name} 
                  className="w-full h-80 object-cover grayscale group-hover:grayscale-0 transition duration-500"
                />
              </div>
              <h4 className="text-xl font-bold">{doctor.name}</h4>
              <p className="text-blue-600 font-medium mb-2 italic text-sm">{doctor.specialty}</p>
              <p className="text-slate-500 text-sm">{doctor.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Doctors;