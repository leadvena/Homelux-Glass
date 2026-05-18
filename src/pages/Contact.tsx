import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Instagram, Send, Loader2, CheckCircle, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  const { t, language } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="bg-midnight py-32 overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="block text-gold text-xs uppercase tracking-luxury mb-4">Get in Touch</span>
            <h1 className="text-5xl md:text-8xl font-serif mb-8 text-softwhite uppercase leading-none">{t('contact.title')}</h1>
            <p className="text-softwhite/60 text-lg mb-16 max-w-md leading-relaxed">{t('contact.subtitle')}</p>

            <div className="space-y-12">
              <div className="flex gap-8 group">
                <div className="w-12 h-12 border border-gold flex items-center justify-center shrink-0 text-gold group-hover:bg-gold group-hover:text-midnight transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-gold font-bold uppercase tracking-luxury text-[10px] mb-2">{language === 'en' ? 'Direct Line' : 'الخط المباشر'}</h4>
                  <p className="text-softwhite text-2xl font-serif italic">+971 [Number]</p>
                </div>
              </div>

              <div className="flex gap-8 group">
                <div className="w-12 h-12 border border-gold flex items-center justify-center shrink-0 text-gold group-hover:bg-gold group-hover:text-midnight transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="text-left rtl:text-right">
                  <h4 className="text-gold font-bold uppercase tracking-luxury text-[10px] mb-2">{language === 'en' ? 'Email Address' : 'البريد الإلكتروني'}</h4>
                  <p className="text-softwhite text-lg tracking-widest break-all">info@homeluxglass.com</p>
                </div>
              </div>

              <div className="flex gap-8 group">
                <div className="w-12 h-12 border border-gold flex items-center justify-center shrink-0 text-gold group-hover:bg-gold group-hover:text-midnight transition-colors">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-gold font-bold uppercase tracking-luxury text-[10px] mb-2">Instagram</h4>
                  <p className="text-softwhite text-lg tracking-widest italic">@homelux.glass</p>
                </div>
              </div>

              <div className="flex gap-8 group">
                <div className="w-12 h-12 border border-gold flex items-center justify-center shrink-0 text-gold group-hover:bg-gold group-hover:text-midnight transition-colors">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-gold font-bold uppercase tracking-luxury text-[10px] mb-2">Showroom</h4>
                  <p className="text-softwhite text-sm leading-relaxed max-w-[200px] uppercase tracking-widest">Sharjah, Industrial Area • UAE</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass p-8 md:p-12 relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} 
                  className="space-y-8"
                >
                  <h3 className="text-2xl font-serif mb-10 text-gold uppercase tracking-tight">{language === 'en' ? 'Inquire Online' : 'اطلب استشارة'}</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-softwhite/40">{t('contact.name')}</label>
                      <input required type="text" className="w-full bg-transparent border-b border-white/10 py-3 text-softwhite focus:border-gold outline-none transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-softwhite/40">{t('contact.phone')}</label>
                      <input required type="tel" className="w-full bg-transparent border-b border-white/10 py-3 text-softwhite focus:border-gold outline-none transition-colors" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-softwhite/40">{t('contact.service')}</label>
                    <select className="w-full bg-transparent border-b border-white/10 py-3 text-softwhite focus:border-gold outline-none transition-colors appearance-none">
                       <option className="bg-midnight">{t('services.shower.title')}</option>
                       <option className="bg-midnight">{t('services.mirror.title')}</option>
                       <option className="bg-midnight">{t('services.staircase.title')}</option>
                       <option className="bg-midnight">Other</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-softwhite/40">{t('contact.message')}</label>
                    <textarea rows={4} className="w-full bg-transparent border-b border-white/10 py-3 text-softwhite focus:border-gold outline-none transition-colors resize-none"></textarea>
                  </div>

                  <button 
                    disabled={isSubmitting}
                    className="w-full bg-gold hover:bg-gold-light text-midnight font-black py-5 uppercase tracking-luxury text-xs shadow-2xl shadow-gold/20 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>{t('contact.submit')}</span>
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full min-h-[400px] flex flex-col items-center justify-center text-center px-4"
                >
                  <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mb-8 border border-gold/20">
                    <CheckCircle className="w-10 h-10 text-gold" />
                  </div>
                  <h2 className="text-3xl font-serif mb-4 uppercase tracking-tight">{language === 'en' ? 'Message Received' : 'تم استلام رسالتك'}</h2>
                  <p className="text-softwhite/60 mb-10 max-w-sm leading-relaxed">{t('contact.success').split('!')[1] || 'We will get back to you within 24 hours.'}</p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-gold border border-gold px-12 py-4 rounded-sm hover:bg-gold hover:text-midnight transition-all font-bold uppercase tracking-luxury text-[10px]"
                  >
                    {language === 'en' ? 'Send Another' : 'إرسال رسالة أخرى'}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
