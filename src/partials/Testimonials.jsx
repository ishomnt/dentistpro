import { Star } from "lucide-react";

const Testimonials = () => {
  const reviews = [
    { 
      name: 'Andi R.', 
      text: 'Pelayanan sangat ramah, tempatnya bersih dan nyaman banget. Gak berasa kayak di klinik gigi, malah kayak di cafe premium. Hasil behelnya juga memuaskan!',
      rating: 5
    },
    { 
      name: 'Maya S.', 
      text: 'Dokter Sarah sangat sabar menjelaskan prosedur scaling. Alatnya modern dan canggih, prosesnya cepat dan minim rasa sakit. Sangat direkomendasikan!',
      rating: 5
    },
    { 
      name: 'Rizky K.', 
      text: 'Bawa anak ke sini gak drama sama sekali. Ruang tunggunya ada area bermain, dokternya juga pinter banget nanganin anak kecil. Top banget!',
      rating: 5
    },
  ];

  return (
    <section id="testimonials" className="section-padding bg-medical-soft/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-medical-primary font-bold tracking-widest uppercase text-xs mb-4 block">Testimoni Pasien</span>
            <h2 className="text-4xl md:text-5xl text-slate-900">Apa Kata Mereka Tentang Kami?</h2>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-sm border border-slate-100">
              <span className="text-2xl font-bold text-slate-900">4.9</span>
              <div className="flex text-yellow-400">
                <Star size={16} fill="currentColor" />
              </div>
              <span className="text-slate-500 text-sm font-medium">Google Reviews</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div key={i} className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100 relative">
              <div className="flex text-yellow-400 mb-6">
                {[...Array(review.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <p className="text-slate-600 italic mb-8 leading-relaxed">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-400">
                  {review.name[0]}
                </div>
                <p className="font-bold text-slate-900">{review.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;