import React, { useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'motion/react';

const FloatingButtons: React.FC = () => {
  const { t, language } = useLanguage();
  const [hovered, setHovered] = useState<'whatsapp' | 'phone' | null>(null);

  const whatsappNumber = "971000000000"; // Placeholder
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Hello%20HomeLux%20Glass`;

  return (
    <>
      {/* WhatsApp Button */}
      <div className={`fixed bottom-6 ${language === 'en' ? 'right-6' : 'left-6'} z-40 flex flex-col items-center`}>
        <AnimatePresence>
          {hovered === 'whatsapp' && (
            <motion.div
              initial={{ opacity: 0, x: language === 'en' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: language === 'en' ? 20 : -20 }}
              className="absolute bottom-full mb-3 px-4 py-2 bg-green-600 text-white text-xs font-semibold rounded-lg shadow-lg whitespace-nowrap"
            >
              {t('contact.whatsapp')}
            </motion.div>
          )}
        </AnimatePresence>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          onMouseEnter={() => setHovered('whatsapp')}
          onMouseLeave={() => setHovered(null)}
          className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-transform hover:scale-110 active:scale-95"
          id="floating-whatsapp"
        >
          <MessageCircle className="w-6 h-6 fill-current" />
        </a>
      </div>

      {/* Phone Button */}
      <div className={`fixed bottom-6 ${language === 'en' ? 'left-6' : 'right-6'} z-40 flex flex-col items-center`}>
        <AnimatePresence>
          {hovered === 'phone' && (
            <motion.div
              initial={{ opacity: 0, x: language === 'en' ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: language === 'en' ? -20 : 20 }}
              className="absolute bottom-full mb-3 px-4 py-2 bg-gold text-midnight text-xs font-bold rounded-lg shadow-lg whitespace-nowrap"
            >
              {language === 'en' ? 'Call Us' : 'اتصل بنا'}
            </motion.div>
          )}
        </AnimatePresence>
        <a
          href="tel:+971000000000"
          onMouseEnter={() => setHovered('phone')}
          onMouseLeave={() => setHovered(null)}
          className="bg-gold text-midnight p-4 rounded-full shadow-2xl transition-transform hover:scale-110 active:scale-95"
          id="floating-phone"
        >
          <Phone className="w-6 h-6 fill-current" />
        </a>
      </div>
    </>
  );
};

export default FloatingButtons;
