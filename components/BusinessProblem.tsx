'use client';

import { motion } from 'framer-motion';

export default function BusinessProblem() {
  return (
    <section className="section-padding section-gap bg-deep-black">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="space-y-16"
        >
          {/* Section Label */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-chrome/60 text-xs uppercase tracking-[0.3em] mb-4">
              02 — Problema de Comunicación
            </p>
            <div className="h-px w-full bg-gradient-to-r from-chrome/20 to-transparent" />
          </motion.div>

          {/* Problem Statement */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="space-y-6"
            >
              <h3 className="text-3xl md:text-4xl font-light leading-tight text-white/90">
                El lujo extremo sigue comunicándose desde la ingeniería,
              </h3>
              <div className="h-px w-20 bg-chrome/40" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 }}
              className="space-y-6"
            >
              <h3 className="text-3xl md:text-4xl font-light leading-tight text-chrome">
                mientras las nuevas audiencias lo viven desde el ego, la emoción y la imagen.
              </h3>
            </motion.div>
          </div>

          {/* Visual Gap */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6 }}
            className="relative h-64 bg-gradient-to-r from-gray-900 via-black to-gray-900 border border-white/5 flex items-center justify-center"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="flex items-center justify-center gap-8">
                  <div className="text-white/20">
                    <p className="text-xs uppercase tracking-widest mb-2">Tradicional</p>
                    <p className="text-2xl">⚙️</p>
                  </div>
                  <div className="h-px w-32 bg-gradient-to-r from-white/20 to-chrome/20" />
                  <div className="text-chrome/40">
                    <p className="text-xs uppercase tracking-widest mb-2">Cultural</p>
                    <p className="text-2xl">✦</p>
                  </div>
                </div>
                <p className="text-xs text-white/30 uppercase tracking-widest">La brecha</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
