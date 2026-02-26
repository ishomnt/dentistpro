import React from 'react';

const statsData = [
  { number: "15k+", label: "Pasien Puas" },
  { number: "12+", label: "Dokter Spesialis" },
  { number: "10+", label: "Tahun Pengalaman" },
  { number: "4.9", label: "Google Rating" }
];

const Statistic = () => {
  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-20">
          {statsData.map((stat, index) => (
            <div key={index} className="text-center p-8 bg-white rounded-3xl shadow-sm border border-slate-100">
              <div className="text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
              <div className="text-slate-500 font-medium text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistic;