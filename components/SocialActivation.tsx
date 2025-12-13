'use client';

import { motion } from 'framer-motion';

const revealSteps = [
  { id: "step-01", number: "01", title: "Presencia neutra", description: "El usuario en su estado inicial" },
  { id: "step-02", number: "02", title: "Aparición de la G-Class", description: "El ícono entra en escena" },
  { id: "step-03", number: "03", title: "Transformación del entorno", description: "El espacio se reconfigura" },
  { id: "step-04", number: "04", title: "Revelación del aura", description: "Poder visual materializado" },
  { id: "step-05", number: "05", title: "Cierre con manifiesto", description: "Mensaje de identidad transformada" }
];

export default function SocialActivation() {
  return (
    <section className="section-padding section-gap bg-gradient-to-b from-gray-900/20 to-deep-black">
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
              07 — Activación Social-First
            </p>
            <div className="h-px w-full bg-gradient-to-r from-chrome/20 to-transparent" />
          </motion.div>

          {/* Format Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-center space-y-8"
          >
            <h3 className="text-5xl md:text-6xl font-light text-chrome uppercase tracking-wider">
              G-AURA REVEAL
            </h3>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Formato vertical diseñado para Instagram Reels y TikTok
            </p>
            <div className="h-px w-32 bg-chrome/40 mx-auto" />
          </motion.div>

          {/* Sequence Steps */}
          <div className="grid md:grid-cols-5 gap-6">
            {revealSteps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1 * index }}
                className="relative group"
              >
                {/* Step Number */}
                <div className="text-7xl font-light text-chrome/10 mb-4 group-hover:text-chrome/20 transition-colors duration-500">
                  {step.number}
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h4 className="text-lg font-light text-white">
                    {step.title}
                  </h4>
                  <p className="text-sm text-white/50 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Connector Line */}
                {index < revealSteps.length - 1 && (
                  <div className="hidden md:block absolute top-12 -right-3 w-6 h-px bg-chrome/20" />
                )}
              </motion.div>
            ))}
          </div>

          {/* Vertical Mockups */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto"
          >
            {[1, 2, 3, 4].map((i) => (
              <div
                key={`mockup-${i}`}
                className="aspect-[9/16] bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-lg overflow-hidden group hover:border-chrome/30 transition-colors duration-500"
              >
                <div className="h-full flex flex-col items-center justify-center p-6 text-center space-y-3">
                  <div className="text-chrome/20 text-4xl">▮</div>
                  <p className="text-xs uppercase tracking-widest text-white/30">
                    Mockup {i}
                  </p>
                  <p className="text-[10px] text-chrome/20">
                    9:16 Vertical
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Platform Tags */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex items-center justify-center gap-6"
          >
            <div className="px-6 py-3 border border-chrome/20 bg-gradient-to-r from-gray-900/50 to-black">
              <p className="text-xs uppercase tracking-widest text-chrome">
                Instagram Reels
              </p>
            </div>
            <div className="w-2 h-2 bg-chrome/40 rotate-45" />
            <div className="px-6 py-3 border border-chrome/20 bg-gradient-to-r from-black to-gray-900/50">
              <p className="text-xs uppercase tracking-widest text-chrome">
                TikTok
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
