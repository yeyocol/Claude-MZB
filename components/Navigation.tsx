'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';

const navItems = [
  { id: 'hero', label: 'Inicio' },
  { id: 'author', label: 'Autor' },
  { id: 'context', label: 'Contexto' },
  { id: 'insight', label: 'Insight' },
  { id: 'idea', label: 'Idea' },
  { id: 'ai', label: 'IA' },
  { id: 'visual', label: 'Visual' },
  { id: 'social', label: 'Social' },
  { id: 'archetypes', label: 'Arquetipos' },
  { id: 'results', label: 'Resultados' },
  { id: 'cta', label: 'Contacto' },
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    // Cache section elements outside handleScroll to prevent memory leak
    const sectionElements = navItems.map(item => ({
      id: item.id,
      element: document.getElementById(item.id)
    }));

    const handleScroll = () => {
      // Show nav after scrolling past hero
      setIsVisible(window.scrollY > window.innerHeight * 0.5);

      // Update active section using cached elements
      const currentSection = sectionElements.find(({ element }) => {
        if (!element) return false;
        const rect = element.getBoundingClientRect();
        return rect.top <= 100 && rect.bottom >= 100;
      });

      if (currentSection) {
        setActiveSection(currentSection.id);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-0.5 bg-chrome/40 origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.3 }}
        className="fixed top-0 left-0 right-0 z-40 bg-deep-black/95 backdrop-blur-md border-b border-white/5"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo/Title */}
            <button
              type="button"
              onClick={() => scrollToSection('hero')}
              className="text-chrome text-sm uppercase tracking-widest font-light hover:text-white transition-colors"
              aria-label="Scroll to top"
            >
              G-Class Case Study
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.slice(1, -1).map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-4 py-2 text-xs uppercase tracking-wider transition-all duration-300 ${
                    activeSection === item.id
                      ? 'text-chrome border-b border-chrome'
                      : 'text-white/50 hover:text-white/80 border-b border-transparent'
                  }`}
                  aria-label={`Navigate to ${item.label}`}
                  aria-current={activeSection === item.id ? 'page' : undefined}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* CTA Button */}
            <button
              type="button"
              onClick={() => scrollToSection('cta')}
              className="px-6 py-2.5 border border-chrome/40 text-chrome text-xs uppercase tracking-widest hover:bg-chrome/10 transition-all duration-300"
              aria-label="Contact"
            >
              Hablemos
            </button>
          </div>
        </div>

        {/* Mobile Progress Dots */}
        <div className="lg:hidden flex justify-center gap-1.5 pb-3 px-6 overflow-x-auto">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`flex-shrink-0 transition-all duration-300 ${
                activeSection === item.id
                  ? 'w-8 h-1.5 bg-chrome'
                  : 'w-1.5 h-1.5 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Navigate to ${item.label}`}
              title={item.label}
            />
          ))}
        </div>
      </motion.nav>
    </>
  );
}
