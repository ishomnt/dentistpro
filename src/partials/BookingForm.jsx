import { Clock, MapPin } from 'lucide-react';
import React, { useState } from 'react';
import Swal from 'sweetalert2';

const BookingForm = () => {
  const [formData, setFormData] = useState({
    nama: '',
    whatsapp: '',
    layanan: 'Scaling & Cleaning'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    Swal.fire({
      title: "Yeayy!!!",
      text: `Terima kasih ${formData.nama}, permintaan booking Anda telah kami terima. Kami akan menghubungi Anda segera.`,
      icon: "success",
      confirmButtonText: "Tutup",
      timer: 5000
    })
  };

  return (
    <section id="booking" className="py-24 bg-white">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-20">
        <div className="fade-in">
          <h2 className="text-4xl font-bold mb-8">Siap Memiliki Senyum Impian?</h2>
          <p className="text-slate-500 mb-10 leading-relaxed text-lg">
            Konsultasikan keluhan gigi Anda sekarang. Tim administrasi kami akan menghubungi Anda dalam kurun waktu 15 menit untuk konfirmasi jadwal.
          </p>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
                <MapPin />
              </div>
              <div>
                <p className="font-bold">Lokasi Kami</p>
                <p className="text-slate-500 text-sm">Jl. Boulevard Gading Serpong No. 12, Tangerang</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
                <Clock />
              </div>
              <div>
                <p className="font-bold">Jam Operasional</p>
                <p className="text-slate-500 text-sm">Senin - Sabtu: 09.00 - 21.00</p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 shadow-sm fade-in">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Nama Lengkap</label>
                <input 
                  type="text" 
                  placeholder="Contoh: Andi Pratama" 
                  className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none transition"
                  value={formData.nama}
                  onChange={(e) => setFormData({...formData, nama: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">No. WhatsApp</label>
                <input 
                  type="tel" 
                  placeholder="0812xxxx" 
                  className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none transition"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Pilih Layanan</label>
              <select 
                className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none transition bg-white"
                value={formData.layanan}
                onChange={(e) => setFormData({...formData, layanan: e.target.value})}
              >
                <option>Scaling & Cleaning</option>
                <option>Behel Gigi</option>
                <option>Whitening</option>
                <option>Lainnya</option>
              </select>
            </div>
            <button 
              type="submit" 
              className="w-full bg-blue-600 text-white py-5 rounded-2xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200"
            >
              Kirim Jadwal Sekarang
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;