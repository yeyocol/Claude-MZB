'use client';

import { motion } from 'framer-motion';

const results = [
  {
    id: "consideracion-aspiracional",
    title: "Aumento de consideración aspiracional",
    description: "La G-Class pasa de ser un producto a ser un deseo de transformación personal."
  },
  {
    id: "conexion-emocional",
    title: "Conexión emocional profunda",
    description: "Los usuarios no solo ven la campaña, la sienten como reflejo de su propia identidad."
  },
  {
    id: "valor-compartidos",
    title: "Alto valor de compartidos",
    description: "El contenido se convierte en auto-expresión, generando viralidad orgánica."
  },
  {
    id: "reforzamiento-cultural",
    title: "Reforzamiento cultural del ícono",
    description: "La G-Class consolida su posición como símbolo cultural de poder y presencia."
  }
];

export default function ExpectedResults() {
  return (
    <section className="section-padding section-gap bg-gradient-to-b from-deep-black via-gray-900/10 to-deep-black">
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
              09 — Impacto Esperado
            </p>
            <div className="h-px w-full bg-gradient-to-r from-chrome/20 to-transparent" />
          </motion.div>

          {/* Results Grid */}
          <div className="grid md:grid-cols-2 gap-12">
            {results.map((result, index) => (
              <motion.div
                key={result.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1 * index }}
                className="space-y-6"
              >
                {/* Number */}
                <div className="text-6xl font-light text-chrome/20">
                  {String(index + 1).padStart(2, '0')}
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h4 className="text-2xl md:text-3xl font-light text-chrome leading-tight">
                    {result.title}
                  </h4>
                  <div className="h-px w-16 bg-chrome/40" />
                  <p className="text-lg text-white/70 leading-relaxed">
                    {result.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Abstract Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6 }}
            className="relative h-64 bg-gradient-to-r from-deep-black via-gray-900/20 to-deep-black border-t border-b border-chrome/10 flex items-center justify-center overflow-hidden"
          >
            {/* Abstract Graph Lines */}
            <div className="absolute inset-0 flex items-end justify-around px-12 pb-12">
              {[60, 75, 85, 95].map((height) => (
                <motion.div
                  key={`graph-${height}`}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${height}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.8 + (height / 20) * 0.1, ease: "easeOut" }}
                  className="w-1 bg-gradient-to-t from-chrome/40 to-chrome/10"
                />
              ))}
            </div>

            {/* Label */}
            <div className="relative z-10">
              <p className="text-xs uppercase tracking-widest text-white/20">
                Visualización conceptual del impacto
              </p>
            </div>
          </motion.div>

          {/* Closing Statement */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 1 }}
            className="text-center pt-12"
          >
            <p className="text-2xl font-light text-white/70 italic max-w-3xl mx-auto leading-relaxed">
              El éxito se mide en transformación cultural, no solo en métricas.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
