'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-deep-black">
      {/* Background Image with Parallax */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-deep-black/20 to-deep-black z-10" />
        {/* Placeholder for hero image */}
        <div className="w-full h-full bg-gradient-to-br from-gray-900 via-black to-gray-800 flex items-center justify-center">
          <div className="text-chrome/20 text-center">
            <div className="text-8xl mb-4">⬛</div>
            <p className="text-sm uppercase tracking-widest">Hero Image: Persona + G-Class</p>
            <p className="text-xs mt-2 opacity-50">Aura dominante · Fondo negro profundo</p>
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center section-padding">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-6xl mx-auto"
        >
          {/* Main Title */}
          <h1 className="editorial-title text-white mb-8">
            <span className="block">NO MANEJAS</span>
            <span className="block">UNA G.</span>
            <span className="block mt-4">TE CONVIERTES</span>
            <span className="block">EN UNA.</span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="editorial-subtitle max-w-2xl mx-auto text-chrome"
          >
            La G-Class como objeto cultural de poder, moda y presencia.
          </motion.p>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2">
            <p className="text-xs uppercase tracking-widest text-chrome/60">Scroll</p>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-px h-12 bg-gradient-to-b from-chrome/60 to-transparent"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
