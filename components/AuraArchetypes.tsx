'use client';

import { motion } from 'framer-motion';

const archetypes = [
  {
    name: "The Mogul",
    phrase: "El imperio se construye en presencia, no en palabras.",
    gradient: "from-amber-900/20 to-black"
  },
  {
    name: "The Icon",
    phrase: "Ser visto es ser recordado. Ser icónico es inevitable.",
    gradient: "from-purple-900/20 to-black"
  },
  {
    name: "The Shadow",
    phrase: "El verdadero poder no necesita luz para dominar.",
    gradient: "from-gray-900/40 to-black"
  },
  {
    name: "The Dominant",
    phrase: "La presencia que ordena el espacio sin mover un dedo.",
    gradient: "from-red-900/20 to-black"
  },
  {
    name: "The Untouchable",
    phrase: "Inaccesible por elección. Admirado por naturaleza.",
    gradient: "from-blue-900/20 to-black"
  }
];

export default function AuraArchetypes() {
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
              08 — Arquetipos de Aura
            </p>
            <div className="h-px w-full bg-gradient-to-r from-chrome/20 to-transparent" />
          </motion.div>

          {/* Intro */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h3 className="text-3xl md:text-4xl font-light leading-tight text-white/90 mb-6">
              Cinco identidades de poder.
              <br />
              <span className="text-chrome">Cinco formas de encarnar la G.</span>
            </h3>
          </motion.div>

          {/* Archetypes Grid */}
          <div className="space-y-8">
            {archetypes.map((archetype, index) => (
              <motion.div
                key={archetype.name}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.1 * index }}
                className="group"
              >
                <div className={`relative bg-gradient-to-r ${archetype.gradient} border border-white/5 overflow-hidden hover:border-chrome/20 transition-all duration-700`}>
                  <div className="grid md:grid-cols-2 min-h-[400px]">
                    {/* Image Area */}
                    <div className={`relative bg-gradient-to-br from-gray-900 to-black flex items-center justify-center border-r border-white/5 ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                      <div className="text-center space-y-4 p-12">
                        <div className="text-chrome/20 text-7xl">◆</div>
                        <p className="text-sm uppercase tracking-widest text-white/30">
                          {archetype.name}
                        </p>
                        <p className="text-xs text-chrome/20">
                          Aura Visual
                        </p>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    </div>

                    {/* Text Area */}
                    <div className="flex flex-col justify-center p-12 md:p-16 space-y-6">
                      <h4 className="text-4xl md:text-5xl font-light text-chrome tracking-wide">
                        {archetype.name}
                      </h4>
                      <div className="h-px w-20 bg-chrome/40" />
                      <p className="text-xl md:text-2xl font-light text-white/80 leading-relaxed italic">
                        "{archetype.phrase}"
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Closing Note */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-center pt-12"
          >
            <p className="text-lg text-white/60 italic">
              Cada arquetipo refleja una forma única de proyectar poder.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
