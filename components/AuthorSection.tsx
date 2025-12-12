'use client';

import { motion } from 'framer-motion';

export default function AuthorSection() {
  return (
    <section className="section-padding bg-deep-black border-t border-white/5">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="max-w-4xl mx-auto"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Author Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-chrome/60 text-sm uppercase tracking-widest mb-4">
                Case Study por
              </p>
              <h2 className="text-4xl md:text-5xl font-light mb-6 leading-tight">
                Creative & AI Strategist
              </h2>
              <div className="h-px w-20 bg-chrome/40 mb-8" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-4"
            >
              <p className="text-lg text-white/70 font-light leading-relaxed">
                Director Creativo especializado en:
              </p>
              <ul className="space-y-3 text-white/60 font-light">
                <li className="flex items-start gap-3">
                  <span className="text-chrome mt-1">—</span>
                  <span>Estrategia cultural</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-chrome mt-1">—</span>
                  <span>Dirección creativa y de arte</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-chrome mt-1">—</span>
                  <span>Campañas social-first</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-chrome mt-1">—</span>
                  <span>Uso avanzado de IA generativa aplicada a marcas</span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative aspect-square bg-gradient-to-br from-gray-900 to-black border border-white/10 flex items-center justify-center"
          >
            <div className="text-chrome/20 text-center p-8">
              <div className="text-6xl mb-4">◆</div>
              <p className="text-xs uppercase tracking-widest">Portrait</p>
              <p className="text-xs mt-2 opacity-50">Creative Director</p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
