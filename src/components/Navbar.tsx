import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'motion/react';

const Navbar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'services', 'gallery', 'about', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.home'), id: 'home' },
    { name: t('nav.services'), id: 'services' },
    { name: t('nav.gallery'), id: 'gallery' },
    { name: t('nav.about'), id: 'about' },
    { name: t('nav.contact'), id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-midnight/90 backdrop-blur-md border-b border-white/10 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Logo */}
        <button onClick={() => handleNavClick('home')} className="flex flex-col items-start translate-y-1 hover:opacity-80 transition-opacity">
          <span className="text-gold font-serif tracking-[0.2em] text-xl md:text-2xl leading-none" id="nav-logo-text">
            HomeLux Glass
          </span>
          <span className="text-softwhite text-[8px] tracking-[0.4em] uppercase opacity-40 mt-1 font-medium">
            Sharjah • Dubai • RAK
          </span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-12 rtl:space-x-reverse">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`text-[10px] uppercase tracking-[0.2em] font-medium transition-colors hover:text-gold ${
                activeSection === link.id ? 'text-gold' : 'text-softwhite'
              }`}
            >
              {link.name}
            </button>
          ))}
          
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleLanguage}
              className="flex border border-gold/40 rounded-full overflow-hidden text-[10px] font-bold"
              id="language-toggle"
            >
              <span className={`px-3 py-1 transition-colors ${language === 'en' ? 'bg-gold text-midnight' : 'text-softwhite hover:bg-gold/10'}`}>EN</span>
              <span className={`px-3 py-1 transition-colors ${language === 'ar' ? 'bg-gold text-midnight' : 'text-softwhite hover:bg-gold/10'}`}>عربي</span>
            </button>
            <button 
              onClick={() => handleNavClick('contact')}
              className="bg-gold text-midnight text-[10px] font-bold uppercase px-5 py-2 tracking-widest rounded-sm hover:bg-gold-light transition-all"
            >
              {t('nav.quote')}
            </button>
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center space-x-4 rtl:space-x-reverse">
          <button onClick={toggleLanguage} className="text-gold" id="mobile-lang-toggle">
            <Globe className="w-5 h-5" />
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="text-gold" id="mobile-menu-btn">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-midnight border-b border-white/10 glass md:hidden overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`text-lg font-medium text-left rtl:text-right ${
                    activeSection === link.id ? 'text-gold' : 'text-softwhite'
                  }`}
                >
                  {link.name}
                </button>
              ))}
              <div className="pt-4 border-t border-white/5 flex flex-col space-y-4">
                <button 
                  onClick={() => handleNavClick('contact')}
                  className="bg-gold text-midnight font-bold py-3 px-6 rounded-sm text-center flex items-center justify-center space-x-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>{t('nav.quote')}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
