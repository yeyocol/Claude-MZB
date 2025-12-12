'use client';

import { motion } from 'framer-motion';

export default function CulturalContext() {
  return (
    <section className="section-padding section-gap bg-deep-black">
      <div className="max-w-5xl mx-auto">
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
              01 — Contexto Cultural
            </p>
            <div className="h-px w-full bg-gradient-to-r from-chrome/20 to-transparent" />
          </motion.div>

          {/* Editorial Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="editorial-quote text-center max-w-4xl mx-auto space-y-8"
          >
            <p className="text-white/90">
              "La G-Class dejó de ser un vehículo.
            </p>
            <p className="text-white/90">
              Hoy es una imagen, una señal, una presencia.
            </p>
            <p className="text-white/90">
              En la música, en la moda y en la cultura urbana,
            </p>
            <p className="text-chrome">
              no se conduce: se encarna."
            </p>
          </motion.div>

          {/* Visual Accent */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="h-px w-32 bg-chrome/40 mx-auto"
          />
        </motion.div>
      </div>
    </section>
  );
}
