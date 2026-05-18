import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'motion/react';
import { ShieldCheck, Users, Globe, ChevronRight, Star } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const Home: React.FC = () => {
  const { t, language } = useLanguage();

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services = [
    { title: t('services.shower.title'), icon: "🚿" },
    { title: t('services.staircase.title'), icon: "🪜" },
    { title: t('services.mirror.title'), icon: "🪞" },
    { title: t('services.partition.title'), icon: "📁" },
    { title: t('services.wardrobe.title'), icon: "👗" },
    { title: t('services.custom.title'), icon: "🚪" },
  ];

  const featuredProjects = [
    { 
      name: language === 'en' ? 'Villa Glass Staircase' : 'درابزين فيلا زجاجي', 
      location: 'Dubai',
      image: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?q=80&w=800&auto=format&fit=crop"
    },
    { 
      name: language === 'en' ? 'Shower Enclosure with Gold Fixtures' : 'كابينة دش بتجهيزات ذهبية', 
      location: 'Sharjah',
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop"
    },
    { 
      name: language === 'en' ? 'Custom Mirror Wall' : 'جدار مرايا مخصص', 
      location: 'RAK',
      image: "https://images.unsplash.com/photo-1620626011761-9963d7b59a05?q=80&w=800&auto=format&fit=crop"
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[95vh] flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 bg-midnight">
          <img 
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2000&auto=format&fit=crop" 
            alt="Luxury Interior" 
            className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale-[20%]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 dark-gradient opacity-40" />
          <div className="spotlight" />
          <div className="absolute inset-0 gold-shimmer opacity-10" />
          <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-midnight to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <span className="block text-gold text-xs uppercase tracking-luxury mb-6">
              {language === 'en' ? 'Premium Mirror & Glass Works' : 'أعمال زجاج ومرايا فاخرة'}
            </span>
            <h1 className="text-softwhite text-6xl md:text-9xl font-serif font-normal leading-[0.9] tracking-tighter mb-8">
              {language === 'en' ? (
                <>Crafting <span className="text-gold">Clarity</span>.<br />Defining Luxury.</>
              ) : (
                <>نصنع <span className="text-gold">الشفافية</span>.<br />نُعرِّف الفخامة.</>
              )}
            </h1>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-12">
              <button 
                onClick={() => handleScroll('contact')}
                className="w-full md:w-auto bg-gold hover:bg-gold-light text-midnight font-bold tracking-luxury text-xs uppercase py-5 px-12 rounded-sm transition-all transform hover:-translate-y-1 shadow-2xl shadow-gold/20"
              >
                {t('hero.ctaQuote')}
              </button>
              <button 
                onClick={() => handleScroll('gallery')}
                className="w-full md:w-auto border border-gold/20 hover:border-gold/50 hover:bg-white/[0.02] text-softwhite tracking-luxury text-xs uppercase py-5 px-12 rounded-sm transition-all backdrop-blur-sm"
              >
                {t('hero.ctaProjects')}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Service Highlights */}
      <section className="py-24 bg-midnight">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 uppercase tracking-tighter">{t('home.servicesTitle')}</h2>
            <div className="w-24 h-1 bg-gold mx-auto" />
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                {...fadeInUp}
                transition={{ delay: idx * 0.1 }}
                className="glass p-10 group hover:border-gold/50 transition-all cursor-pointer relative overflow-hidden rounded-xl"
                onClick={() => handleScroll('services')}
              >
                <div className="w-12 h-12 border border-gold/30 flex items-center justify-center mb-8 group-hover:border-gold transition-colors">
                  <div className="w-2 h-2 bg-gold group-hover:scale-125 transition-transform" />
                </div>
                <h3 className="text-softwhite font-serif uppercase tracking-luxury text-sm md:text-base mb-2 group-hover:text-gold transition-colors">
                  {service.title}
                </h3>
                <p className="text-softwhite/40 text-[10px] uppercase tracking-wide leading-relaxed">
                  Bespoke {service.title} solutions for luxury residences in UAE.
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-charcoal relative">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {t('why').map((item: any, idx: number) => (
              <motion.div
                key={idx}
                {...fadeInUp}
                transition={{ delay: idx * 0.2 }}
                className="flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full border border-gold/30 flex items-center justify-center mb-6 text-gold">
                  {idx === 0 ? <ShieldCheck className="w-8 h-8" /> : idx === 1 ? <Users className="w-8 h-8" /> : <Globe className="w-8 h-8" />}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gold uppercase tracking-widest">{item.title}</h3>
                <p className="text-softwhite/60 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-midnight">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <motion.div {...fadeInUp} className="flex justify-between items-end mb-16">
            <div className="flex-1">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 uppercase tracking-tighter">{t('home.featuredTitle')}</h2>
              <div className="w-24 h-1 bg-gold" />
            </div>
            <button 
              onClick={() => handleScroll('gallery')}
              className="text-gold text-xs uppercase tracking-widest font-bold flex items-center gap-2 hover:gap-3 transition-all"
            >
              {t('nav.gallery')} <ChevronRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((project, idx) => (
              <motion.div
                key={idx}
                {...fadeInUp}
                transition={{ delay: idx * 0.2 }}
                className="group relative h-96 overflow-hidden glass cursor-pointer"
                onClick={() => handleScroll('gallery')}
              >
                <img 
                  src={project.image} 
                  alt={project.name} 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-60"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/40 to-transparent" />
                
                <div className="absolute bottom-0 left-0 w-full p-8 transition-transform group-hover:-translate-y-2">
                  <span className="text-gold text-[10px] tracking-[0.2em] uppercase font-bold mb-2 block">{project.location}</span>
                  <h4 className="text-xl font-bold text-softwhite uppercase tracking-tight">{project.name}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-charcoal/50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 uppercase tracking-tighter">{t('home.testimonialsTitle')}</h2>
            <div className="w-24 h-1 bg-gold mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((_, idx) => (
              <motion.div
                key={idx}
                {...fadeInUp}
                className="glass p-8 flex flex-col items-center text-center rounded-sm"
              >
                <div className="flex space-x-1 mb-4">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-4 h-4 text-gold fill-gold" />)}
                </div>
                <p className="text-softwhite/80 italic mb-6 leading-relaxed">
                  {idx === 0 
                    ? "HomeLux transformed our villa with their incredible glass work. The finish is impeccable."
                    : idx === 1 
                    ? "أفضل شركة أعمال زجاج في الشارقة. دقة في المواعيد وإتقان في العمل."
                    : "The gold-framed mirrors they installed in our hotel lobby are truly a work of art."}
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gold-gradient shrink-0" />
                  <div className="text-left rtl:text-right">
                    <h5 className="font-bold text-sm text-softwhite">{idx === 0 ? "John D." : idx === 1 ? "محمد العلي" : "Sarah J."}</h5>
                    <span className="text-[10px] text-softwhite/40 uppercase tracking-widest">{idx === 0 ? "Dubai" : idx === 1 ? "Sharjah" : "Abu Dhabi"}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 gold-gradient opacity-10" />
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center relative z-10">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl md:text-6xl font-serif mb-6 uppercase leading-tight">{t('home.ctaTitle')}</h2>
            <p className="text-softwhite/60 text-lg mb-12 tracking-widest uppercase">{t('home.ctaSubtitle')}</p>
            <button 
              onClick={() => handleScroll('contact')}
              className="bg-gold hover:bg-gold-light text-midnight font-black py-5 px-16 rounded-sm inline-block transition-all shadow-2xl shadow-gold/40 text-xs uppercase tracking-luxury"
            >
              {t('home.ctaButton')}
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
