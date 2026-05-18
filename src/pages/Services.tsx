import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'motion/react';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const Services: React.FC = () => {
  const { t } = useLanguage();

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const serviceData = [
    { 
      title: t('services.shower.title'), 
      desc: t('services.shower.desc'), 
      id: 'shower',
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1200"
    },
    { 
      title: t('services.staircase.title'), 
      desc: t('services.staircase.desc'), 
      id: 'staircase',
      image: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?q=80&w=1200"
    },
    { 
      title: t('services.mirror.title'), 
      desc: t('services.mirror.desc'), 
      id: 'mirror',
      image: "https://images.unsplash.com/photo-1620626011761-9963d7b59a05?q=80&w=1200"
    },
    { 
      title: t('services.partition.title'), 
      desc: t('services.partition.desc'), 
      id: 'partition',
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200"
    },
    { 
      title: t('services.wardrobe.title'), 
      desc: t('services.wardrobe.desc'), 
      id: 'wardrobe',
      image: "https://images.unsplash.com/photo-1512918766671-56f0b1704921?q=80&w=1200"
    },
    { 
      title: t('services.custom.title'), 
      desc: t('services.custom.desc'), 
      id: 'custom',
      image: "https://images.unsplash.com/photo-1505691938895-1758d7eaa511?q=80&w=1200"
    },
  ];

  return (
    <div className="bg-midnight overflow-hidden">
      {/* Header */}
      <section className="pt-32 pb-16 px-4 text-center border-b border-white/5">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <span className="block text-gold text-xs uppercase tracking-luxury mb-4">{t('hero.tagline')}</span>
          <h1 className="text-5xl md:text-8xl font-serif leading-none uppercase tracking-tighter">{t('nav.services')}</h1>
        </motion.div>
      </section>

      {/* Service Sections */}
      <div className="py-20 flex flex-col gap-32">
        {serviceData.map((service, idx) => (
          <section key={service.id} className="max-w-7xl mx-auto px-4 md:px-8">
            <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center`}>
              <motion.div
                {...fadeInUp}
                className={`h-96 md:h-[600px] relative overflow-hidden rounded-sm group ${idx % 2 !== 0 ? 'md:order-2' : ''}`}
              >
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-midnight/30 group-hover:bg-transparent transition-colors duration-500" />
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-midnight to-transparent" />
              </motion.div>

              <motion.div
                {...fadeInUp}
                className={idx % 2 !== 0 ? 'md:order-1' : ''}
              >
                <span className="text-gold font-bold text-[10px] tracking-luxury mb-4 block uppercase opacity-60">Precision Glass // 0{idx + 1}</span>
                <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">{service.title}</h2>
                <p className="text-softwhite/60 text-lg leading-relaxed mb-12">{service.desc}</p>
                
                <div className="space-y-4 mb-12">
                  <div className="flex items-center gap-4">
                    <div className="w-5 h-5 border border-gold/40 flex items-center justify-center shrink-0">
                      <div className="w-1.5 h-1.5 bg-gold" />
                    </div>
                    <span className="text-softwhite/80 text-xs uppercase tracking-wide">German Technology & European Standards</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-5 h-5 border border-gold/40 flex items-center justify-center shrink-0">
                      <div className="w-1.5 h-1.5 bg-gold" />
                    </div>
                    <span className="text-softwhite/80 text-xs uppercase tracking-wide">Tempered & Safety Glass Options</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-5 h-5 border border-gold/40 flex items-center justify-center shrink-0">
                      <div className="w-1.5 h-1.5 bg-gold" />
                    </div>
                    <span className="text-softwhite/80 text-xs uppercase tracking-wide">{t('services.available')}</span>
                  </div>
                </div>

                <button 
                  onClick={() => handleScroll('contact')}
                  className="inline-flex items-center gap-6 bg-gold text-midnight font-bold tracking-luxury text-xs uppercase py-5 px-12 rounded-sm hover:bg-gold-light transition-all shadow-xl shadow-gold/20"
                >
                  {t('services.getQuote')}
                </button>
              </motion.div>
            </div>
          </section>
        ))}
      </div>

      {/* CTA Section */}
      <section className="py-24 bg-charcoal border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 font-serif uppercase">Need a Custom Solution?</h2>
            <p className="text-softwhite/60 text-lg mb-12">
              If you have a unique vision for your villa or office, our master craftsmen can bring it to life. We handle bespoke projects that others find impossible.
            </p>
            <button 
              onClick={() => handleScroll('contact')}
              className="text-gold border-b-2 border-gold pb-1 font-bold text-xl hover:text-white hover:border-white transition-all uppercase tracking-luxury"
            >
              Schedule a Design Consultation
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
