import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'motion/react';
import { Award, Shield, CheckCircle, Map } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const About: React.FC = () => {
  const { t } = useLanguage();

  const values = [
    { title: t('about.values.quality'), icon: <Award className="w-8 h-8" />, desc: 'We never compromise on the quality of our glass or fixtures.' },
    { title: t('about.values.precision'), icon: <Shield className="w-8 h-8" />, desc: 'Every millimeter counts. Precision is in our DNA.' },
    { title: t('about.values.trust'), icon: <CheckCircle className="w-8 h-8" />, desc: 'Building long-term relationships with UAE\'s top developers.' }
  ];

  return (
    <div className="bg-midnight overflow-hidden">
      {/* Header */}
      <section className="pt-32 pb-24 px-4 text-center">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <span className="block text-gold text-xs uppercase tracking-luxury mb-4">The HomeLux Story</span>
          <h1 className="text-5xl md:text-8xl font-serif leading-none uppercase tracking-tighter mb-8">{t('nav.about')}</h1>
          <div className="w-32 h-1 bg-gold mx-auto" />
        </motion.div>
      </section>

      {/* Brand Story */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-4xl md:text-6xl font-serif mb-10 leading-tight uppercase">{t('about.storyTitle')}</h2>
            <p className="text-softwhite/60 text-lg leading-relaxed mb-12">
              {t('about.storyDesc')}
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="glass p-6 border-l-4 border-gold group hover:glass-gold transition-all">
                <span className="text-gold font-bold text-3xl block group-hover:scale-110 transition-transform">500+</span>
                <span className="text-softwhite/40 text-[10px] uppercase tracking-widest font-bold">{t('about.stats.projects')}</span>
              </div>
              <div className="glass p-6 border-l-4 border-gold group hover:glass-gold transition-all">
                <span className="text-gold font-bold text-3xl block group-hover:scale-110 transition-transform">15+</span>
                <span className="text-softwhite/40 text-[10px] uppercase tracking-widest font-bold">Years Experience</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            {...fadeInUp} 
            className="relative h-[600px] overflow-hidden group"
          >
            <img 
              src="https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?q=80&w=1200" 
              alt="Artisan Glass Workshop" 
              className="w-full h-full object-cover grayscale-[50%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 opacity-80"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-midnight/20 group-hover:bg-transparent transition-colors duration-500" />
            <div className="absolute bottom-10 right-10 bg-midnight/80 backdrop-blur-md p-8 border border-gold/20 shadow-2xl">
              <span className="text-gold text-4xl font-serif italic italic leading-none">Sharjah Based.</span>
              <span className="block text-softwhite/40 text-[10px] uppercase tracking-widest mt-2">Serving all Emirates</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {values.map((v, i) => (
              <motion.div 
                key={i} 
                {...fadeInUp} 
                transition={{ delay: i * 0.2 }}
                className="text-center group"
              >
                <div className="w-20 h-20 mx-auto border border-gold/30 flex items-center justify-center text-gold mb-8 group-hover:border-gold group-hover:scale-110 transition-all">
                  {v.icon}
                </div>
                <h3 className="text-2xl font-serif mb-4 uppercase tracking-tight">{v.title}</h3>
                <p className="text-softwhite/60 leading-relaxed text-sm">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage */}
      <section className="py-32 max-w-7xl mx-auto px-4 md:px-8 text-center">
        <motion.div {...fadeInUp}>
          <div className="w-12 h-12 mx-auto border border-gold/40 flex items-center justify-center text-gold mb-10">
            <Map className="w-6 h-6" />
          </div>
          <h2 className="text-4xl md:text-7x font-serif mb-8 uppercase leading-none">Nationwide Excellence</h2>
          <p className="text-softwhite/60 text-lg mb-16 max-w-2xl mx-auto leading-relaxed">
            From our headquarters in Sharjah, we deploy teams across all major emirates. 
            Whether it's a beach villa in RAK or a high-end penthouse in Dubai Marina, our reach is absolute.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6">
            {['Dubai', 'Sharjah', 'Ajman', 'RAK', 'Abu Dhabi'].map(emirate => (
              <div key={emirate} className="px-10 py-4 glass hover:border-gold/50 transition-all text-gold font-bold tracking-luxury text-[10px] uppercase cursor-default">
                {emirate}
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default About;
