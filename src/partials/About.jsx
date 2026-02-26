import { CheckCircle2 } from "lucide-react";

const About = () => {
  const stats = [
    { label: 'Tahun Pengalaman', value: '12+' },
    { label: 'Pasien Terlayani', value: '5K+' },
    { label: 'Dokter Spesialis', value: '8' },
    { label: 'Rating Pasien', value: '4.9' },
  ];

  return (
    <section id="about" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <img src="https://picsum.photos/seed/about1/400/500" className="rounded-2xl shadow-lg" alt="Clinic" referrerPolicy="no-referrer" />
              <img src="https://picsum.photos/seed/about2/400/500" className="rounded-2xl shadow-lg mt-8" alt="Clinic" referrerPolicy="no-referrer" />
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <span className="text-medical-primary font-bold tracking-widest uppercase text-xs mb-4 block">Tentang DentaCare</span>
            <h2 className="text-4xl md:text-5xl mb-6 text-slate-900">Klinik Gigi Modern dengan Pendekatan Keluarga</h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              DentaCare didirikan dengan visi untuk mengubah persepsi masyarakat tentang kunjungan ke dokter gigi. Kami percaya bahwa perawatan gigi tidak harus menakutkan. Dengan suasana yang tenang, teknologi terkini, dan tim yang ramah, kami memastikan setiap kunjungan Anda terasa nyaman.
            </p>
            
            <div className="space-y-4 mb-10">
              {[
                'Peralatan medis teknologi terbaru',
                'Dokter spesialis berpengalaman',
                'Lingkungan ramah anak & keluarga',
                'Proses administrasi cepat & mudah'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-medical-soft rounded-full flex items-center justify-center text-medical-primary">
                    <CheckCircle2 size={16} />
                  </div>
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-slate-100">
              {stats.map((stat, i) => (
                <div key={i}>
                  <p className="text-3xl font-serif font-bold text-medical-primary mb-1">{stat.value}</p>
                  <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;