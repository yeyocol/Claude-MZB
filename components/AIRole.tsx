'use client';

import { motion } from 'framer-motion';

const aiFeatures = [
  {
    id: "amplifica-presencia",
    title: "Amplifica la presencia del usuario",
    description: "La IA eleva la identidad personal a un nivel visual de alto impacto."
  },
  {
    id: "convierte-identidad",
    title: "Convierte la identidad en imagen de poder",
    description: "Transforma características personales en expresiones visuales dominantes."
  },
  {
    id: "eleva-usuario",
    title: "Eleva al usuario al nivel del ícono G-Class",
    description: "Fusiona la esencia del usuario con el estatus cultural del vehículo."
  },
  {
    id: "traduce-emocion",
    title: "Traduce ego y emoción en escenas visuales",
    description: "Materializa sentimientos de poder en composiciones fotográficas únicas."
  }
];

export default function AIRole() {
  return (
    <section className="section-padding section-gap bg-gradient-to-b from-deep-black to-gray-900/20">
      <div className="max-w-6xl mx-auto">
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
              05 — Rol de la IA · El Corazón del Caso
            </p>
            <div className="h-px w-full bg-gradient-to-r from-chrome/20 to-transparent" />
          </motion.div>

          {/* Intro */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="max-w-4xl"
          >
            <h3 className="text-3xl md:text-5xl font-light leading-tight mb-8 text-white">
              La IA como un espejo de identidad y poder,
              <span className="text-chrome"> no como una herramienta técnica.</span>
            </h3>
            <div className="h-px w-24 bg-chrome/40" />
          </motion.div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {aiFeatures.map((feature, index) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1 * index }}
                className="group"
              >
                <div className="bg-gradient-to-br from-gray-900/50 to-black border border-white/5 p-8 h-full hover:border-chrome/20 transition-colors duration-500">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-1 h-16 bg-chrome/40 group-hover:bg-chrome transition-colors duration-500" />
                    <div className="space-y-4">
                      <h4 className="text-xl font-light text-chrome">
                        {feature.title}
                      </h4>
                      <p className="text-white/60 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6 }}
            className="relative h-96 bg-gradient-to-br from-gray-900 via-black to-gray-900 border border-chrome/10 flex items-center justify-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(192,192,192,0.1),transparent_50%)]" />
            <div className="relative z-10 text-center space-y-4">
              <div className="text-chrome/30 text-7xl">✦</div>
              <p className="text-xs uppercase tracking-widest text-white/30">
                IA Generativa · Espejo de Identidad
              </p>
            </div>
          </motion.div>

          {/* Closing Statement */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-center"
          >
            <p className="text-xl md:text-2xl font-light text-white/70 italic max-w-3xl mx-auto">
              El lenguaje es estratégico, humano y aspiracional.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
