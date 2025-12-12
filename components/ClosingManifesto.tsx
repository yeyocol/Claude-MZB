'use client';

import { motion } from 'framer-motion';

export default function ClosingManifesto() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-deep-black overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-chrome/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-chrome/5 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 section-padding w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl mx-auto text-center space-y-16"
        >
          {/* Main Statement */}
          <div className="space-y-8">
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="text-5xl md:text-7xl lg:text-8xl font-light leading-[1.1] text-white"
            >
              La G-Class
              <br />
              <span className="text-chrome">no te acompaña.</span>
            </motion.h2>

            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.6 }}
              className="h-px w-40 bg-chrome/40 mx-auto"
            />

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.8 }}
              className="text-5xl md:text-7xl lg:text-8xl font-light leading-[1.1] text-chrome"
            >
              Te define.
            </motion.h2>
          </div>

          {/* Decorative Element */}
          <motion.div
            initial={{ opacity: 0, rotate: 0 }}
            whileInView={{ opacity: 1, rotate: 45 }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: 1.2 }}
            className="w-4 h-4 bg-chrome/40 mx-auto"
          />
        </motion.div>
      </div>

      {/* Vignette Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(10,10,10,0.8)_100%)] pointer-events-none" />
    </section>
  );
}
