'use client';

import { motion } from 'framer-motion';

const visualStyles = [
  { id: 1, label: "Negro Profundo", sublabel: "Fondo dominante" },
  { id: 2, label: "Cromo", sublabel: "Reflejos de poder" },
  { id: 3, label: "Sombras Duras", sublabel: "Contraste dramático" },
  { id: 4, label: "Low-Angle", sublabel: "Perspectiva de dominio" },
  { id: 5, label: "Street Luxury", sublabel: "Cultura urbana elevada" },
  { id: 6, label: "Presencia", sublabel: "Aura visual" }
];

export default function VisualTerritory() {
  return (
    <section className="section-padding section-gap bg-deep-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="space-y-20"
        >
          {/* Section Label */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-chrome/60 text-xs uppercase tracking-[0.3em] mb-4">
              06 — Territorio Visual
            </p>
            <div className="h-px w-full bg-gradient-to-r from-chrome/20 to-transparent" />
          </motion.div>

          {/* Intro */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="max-w-3xl"
          >
            <h3 className="text-3xl md:text-4xl font-light leading-tight text-white/90">
              Una dirección de arte consistente.
              <br />
              <span className="text-chrome">Estética global de lujo cultural.</span>
            </h3>
          </motion.div>

          {/* Visual Gallery */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visualStyles.map((style, index) => (
              <motion.div
                key={style.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1 * index }}
                className="group relative aspect-[4/5] bg-gradient-to-br from-gray-900 to-black border border-white/5 overflow-hidden hover:border-chrome/30 transition-all duration-500"
              >
                {/* Placeholder Content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-3">
                    <div className="text-chrome/20 text-5xl">◆</div>
                    <div className="space-y-1">
                      <p className="text-sm uppercase tracking-widest text-white/40">
                        {style.label}
                      </p>
                      <p className="text-xs text-chrome/30">
                        {style.sublabel}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-chrome/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            ))}
          </div>

          {/* Style Attributes */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6 }}
            className="grid md:grid-cols-5 gap-8 pt-12 border-t border-white/5"
          >
            {["Negro profundo", "Cromo", "Sombras duras", "Encuadres low-angle", "Street luxury"].map((attr, index) => (
              <div key={index} className="text-center space-y-2">
                <div className="w-12 h-12 mx-auto border border-chrome/20 flex items-center justify-center">
                  <div className="w-2 h-2 bg-chrome/40 rotate-45" />
                </div>
                <p className="text-xs uppercase tracking-widest text-white/50">
                  {attr}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
