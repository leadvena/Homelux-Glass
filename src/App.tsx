/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

// Sections (formerly pages)
import HomeSection from './pages/Home';
import ServicesSection from './pages/Services';
import GallerySection from './pages/Gallery';
import AboutSection from './pages/About';
import ContactSection from './pages/Contact';

const AppContent: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans rtl:font-arabic selection:bg-gold/30 scroll-smooth">
        <Navbar />
        <main className="flex-grow">
          <section id="home">
            <HomeSection />
          </section>
          <section id="services">
            <ServicesSection />
          </section>
          <section id="gallery">
            <GallerySection />
          </section>
          <section id="about">
            <AboutSection />
          </section>
          <section id="contact">
            <ContactSection />
          </section>
        </main>
        <Footer />
        <FloatingButtons />
      </div>
    </Router>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
