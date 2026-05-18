import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { X, MapPin, Maximize2 } from 'lucide-react';

const Gallery: React.FC = () => {
  const { t, language } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const filters = [
    { id: 'all', name: t('gallery.filters.all') },
    { id: 'staircase', name: t('gallery.filters.staircases') },
    { id: 'shower', name: t('gallery.filters.shower') },
    { id: 'mirror', name: t('gallery.filters.mirrors') },
    { id: 'partition', name: t('gallery.filters.partitions') },
    { id: 'custom', name: t('gallery.filters.custom') },
  ];

  const projects = [
    { id: 1, type: 'staircase', name: language === 'en' ? 'Spiral Manor' : 'قصر لولبي', location: 'Dubai, Emirates Hills', image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?q=80&w=800' },
    { id: 2, type: 'shower', name: language === 'en' ? 'Gold Rain' : 'مطر ذهبي', location: 'Sharjah, Aljada', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800' },
    { id: 3, type: 'mirror', name: language === 'en' ? 'Geometric Wall' : 'جدار هندسي', location: 'Abu Dhabi, Yas Island', image: 'https://images.unsplash.com/photo-1620626011761-9963d7b59a05?q=80&w=800' },
    { id: 4, type: 'partition', name: language === 'en' ? 'Office Zenith' : 'مكتب سمت', location: 'Dubai, DIFC', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800' },
    { id: 5, type: 'staircase', name: language === 'en' ? 'Crystal Steps' : 'درجات كريستال', location: 'RAK, Mina Al Arab', image: 'https://images.unsplash.com/photo-1505691938895-1758d7eaa511?q=80&w=800' },
    { id: 6, type: 'custom', name: language === 'en' ? 'Smart Entry' : 'مدخل ذكي', location: 'Ajman, Al Zahra', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=800' },
    { id: 7, type: 'mirror', name: language === 'en' ? 'Infinity Hallway' : 'ردهة اللانهاية', location: 'Dubai, Palm Jumeirah', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800' },
    { id: 8, type: 'shower', name: language === 'en' ? 'Matte Suite' : 'جناح أسود مطفي', location: 'Sharjah, Muwaileh', image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=800' },
    { id: 9, type: 'partition', name: language === 'en' ? 'Frosted Zen' : 'قاطع ضبابي', location: 'RAK, Marjan Island', image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=800' },
    { id: 10, type: 'custom', name: language === 'en' ? 'Etched Luxury' : 'فخامة محفورة', location: 'Abu Dhabi, Saadiyat', image: 'https://images.unsplash.com/photo-1512918766671-56f0b1704921?q=80&w=800' },
    { id: 11, type: 'staircase', name: language === 'en' ? 'Modern Floating' : 'سلم معلق حديث', location: 'Dubai, Jumeirah', image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=800' },
    { id: 12, type: 'mirror', name: language === 'en' ? 'Bronze Accent' : 'لمسة برونزية', location: 'Sharjah, Al Khan', image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=800' },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.type === activeFilter);

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-midnight py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <span className="block text-gold text-xs uppercase tracking-luxury mb-4">Our Masterpieces</span>
            <h1 className="text-5xl md:text-8xl font-serif leading-none uppercase tracking-tighter mb-8">{t('nav.gallery')}</h1>
            <div className="w-24 h-1 bg-gold mx-auto" />
          </motion.div>
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 mt-12">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-8 py-3 rounded-sm text-[10px] uppercase font-bold tracking-luxury transition-all ${
                  activeFilter === filter.id 
                    ? 'bg-gold text-midnight shadow-lg shadow-gold/20' 
                    : 'bg-white/5 text-softwhite/60 hover:bg-white/10 hover:border-gold/30 border border-white/5'
                }`}
              >
                {filter.name}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="group relative aspect-[4/5] overflow-hidden glass rounded-sm cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <img 
                  src={project.image} 
                  alt={project.name} 
                  className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale-[30%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-midnight/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity" />
                
                <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/30 transition-all duration-500 m-4" />
                
                <div className="absolute bottom-0 left-0 w-full p-10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-gold text-[10px] tracking-luxury uppercase font-bold block mb-2">{project.location}</span>
                  <h3 className="text-2xl font-serif text-softwhite uppercase tracking-tight leading-none">{project.name}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-midnight/95 backdrop-blur-xl"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl glass p-8 md:p-12 overflow-hidden rounded-sm"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 text-gold hover:text-white transition-colors"
              >
                <X className="w-8 h-8" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="relative aspect-square overflow-hidden rounded-sm">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div>
                  <span className="text-gold font-bold uppercase tracking-luxury text-[10px] mb-4 block">
                    {filters.find(f => f.id === selectedProject.type)?.name}
                  </span>
                  <h2 className="text-4xl md:text-6xl font-serif mb-6 text-softwhite leading-none uppercase">{selectedProject.name}</h2>
                  <div className="flex items-center gap-2 text-gold mb-8 italic">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{selectedProject.location}</span>
                  </div>
                  
                  <p className="text-softwhite/60 text-lg mb-10 leading-relaxed">
                    This project highlights our commitment to detail and high-end aesthetics. We used premium {selectedProject.type === 'shower' ? 'tempered' : 'laminated'} glass with custom {selectedProject.type === 'mirror' ? 'beveled' : 'polished'} edges for this signature HomeLux look.
                  </p>

                  <button 
                    onClick={() => {
                      setSelectedProject(null);
                      handleScroll('contact');
                    }}
                    className="bg-gold text-midnight font-bold tracking-luxury text-xs uppercase py-5 px-12 rounded-sm hover:bg-gold-light transition-all"
                  >
                    {t('nav.quote')}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
