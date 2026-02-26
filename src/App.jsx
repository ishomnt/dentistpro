import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './partials/Hero';
import Statistic from './partials/Statistic';
import Services from './partials/Services';
import Doctors from './partials/Doctors';
import BookingForm from './partials/BookingForm';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsapp';
function App() {
  useEffect(() => {
    // Intersection Observer untuk fade-in animation
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // Initialize Lucide Icons
    if (window.lucide) {
      window.lucide.createIcons();
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-slate-50 text-slate-900 overflow-x-hidden">
      <Navbar />
      <Hero />
      <Statistic />
      <Services />
      <Doctors />
      <BookingForm />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;