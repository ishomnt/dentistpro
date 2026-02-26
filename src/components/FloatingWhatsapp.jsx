import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

const FloatingWhatsApp = () => {
  return (
    <motion.a 
      href="https://wa.me/628123456789"
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-2xl shadow-medical-emerald/40 cursor-pointer">
      <MessageCircle size={32} />
      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse" />
    </motion.a>
  );
};

export default FloatingWhatsApp;
