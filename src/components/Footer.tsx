import React from 'react';
import { Instagram, Mail, Phone, MapPin, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-midnight border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <button onClick={() => handleScroll('home')} className="flex flex-col items-start mb-6 hover:opacity-80 transition-opacity">
              <span className="text-gold font-semibold tracking-widest text-2xl">
                HOMELUX
              </span>
              <span className="text-softwhite text-[10px] tracking-[0.3em] uppercase opacity-80 -mt-1">
                GLASS & MIRRORS
              </span>
            </button>
            <p className="text-softwhite/60 text-sm leading-relaxed mb-6">
              {t('about.storyDesc').substring(0, 150)}...
            </p>
            <div className="flex space-x-4 rtl:space-x-reverse">
              <a href="https://instagram.com/homeluxglass" target="_blank" rel="noreferrer" className="text-gold hover:text-white transition-colors" id="footer-ig">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="mailto:info@homeluxglass.com" className="text-gold hover:text-white transition-colors" id="footer-mail">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-softwhite font-semibold mb-6 uppercase tracking-wider text-sm">{t('nav.gallery')}</h4>
            <ul className="space-y-3">
              <li><button onClick={() => handleScroll('gallery')} className="text-softwhite/60 hover:text-gold text-sm transition-colors">{t('gallery.filters.staircases')}</button></li>
              <li><button onClick={() => handleScroll('gallery')} className="text-softwhite/60 hover:text-gold text-sm transition-colors">{t('gallery.filters.shower')}</button></li>
              <li><button onClick={() => handleScroll('gallery')} className="text-softwhite/60 hover:text-gold text-sm transition-colors">{t('gallery.filters.mirrors')}</button></li>
              <li><button onClick={() => handleScroll('gallery')} className="text-softwhite/60 hover:text-gold text-sm transition-colors">{t('gallery.filters.partitions')}</button></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-softwhite font-semibold mb-6 uppercase tracking-wider text-sm">{t('contact.info')}</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 rtl:space-x-reverse">
                <Phone className="w-4 h-4 text-gold shrink-0 mt-1" />
                <span className="text-softwhite/60 text-sm">+971 [Number]</span>
              </li>
              <li className="flex items-start space-x-3 rtl:space-x-reverse">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                <span className="text-softwhite/60 text-sm">Sharjah, Dubai, RAK - UAE</span>
              </li>
              <li className="flex items-start space-x-3 rtl:space-x-reverse">
                <Clock className="w-4 h-4 text-gold shrink-0 mt-1" />
                <span className="text-softwhite/60 text-sm">{t('contact.workingHours')}</span>
              </li>
            </ul>
          </div>

          {/* Areas */}
          <div>
            <h4 className="text-softwhite font-semibold mb-6 uppercase tracking-wider text-sm">Service Areas</h4>
            <div className="flex flex-wrap gap-2">
              {['Dubai', 'Sharjah', 'Ajman', 'RAK', 'Abu Dhabi'].map(city => (
                <span key={city} className="px-2 py-1 bg-white/5 border border-white/10 text-softwhite/40 text-[10px] uppercase tracking-tighter">
                  {city}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-softwhite/40 text-xs">
            © {currentYear} HomeLux Glass. All rights reserved.
          </p>
          <div className="flex space-x-6 rtl:space-x-reverse text-xs text-softwhite/40">
            <button onClick={() => handleScroll('about')} className="hover:text-gold">Privacy Policy</button>
            <button onClick={() => handleScroll('about')} className="hover:text-gold">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
