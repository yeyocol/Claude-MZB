'use client';

import { motion } from 'framer-motion';

const ctas = [
  {
    id: "servicios",
    label: "Servicios",
    title: "¿Quieres construir campañas donde la creatividad, la estrategia y la IA se unan?",
    buttonText: "Consultar servicios",
    buttonLink: "mailto:contacto@ejemplo.com?subject=Consulta%20de%20Servicios"
  },
  {
    id: "cursos",
    label: "Educación",
    title: "Aprende a crear casos, campañas y universos visuales como este.",
    buttonText: "Ver cursos y formación",
    buttonLink: "mailto:contacto@ejemplo.com?subject=Información%20sobre%20Cursos"
  }
];

export default function CTASection() {
  return (
    <section className="section-padding bg-gradient-to-b from-deep-black to-gray-900/20 border-t border-white/5">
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
            className="text-center"
          >
            <p className="text-chrome/60 text-xs uppercase tracking-[0.3em] mb-4">
              Trabajemos juntos
            </p>
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-chrome/20 to-transparent mx-auto" />
          </motion.div>

          {/* CTA Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            {ctas.map((cta, index) => (
              <motion.div
                key={cta.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 * index }}
                className="group"
              >
                <div className="bg-gradient-to-br from-gray-900/50 to-black border border-white/10 p-10 h-full flex flex-col justify-between hover:border-chrome/30 transition-all duration-500">
                  <div className="space-y-6 mb-8">
                    <p className="text-xs uppercase tracking-widest text-chrome/60">
                      {cta.label}
                    </p>
                    <h3 className="text-2xl md:text-3xl font-light leading-tight text-white/90">
                      {cta.title}
                    </h3>
                  </div>

                  <a
                    href={cta.buttonLink}
                    className="inline-flex items-center justify-center px-8 py-4 border border-chrome/40 text-chrome uppercase text-xs tracking-widest hover:bg-chrome/10 transition-all duration-300 group-hover:border-chrome"
                  >
                    {cta.buttonText}
                    <span className="ml-3 group-hover:translate-x-1 transition-transform duration-300">
                      →
                    </span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Contact CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-center pt-12 border-t border-white/5"
          >
            <p className="text-white/50 mb-6 text-lg">
              ¿Tienes un proyecto en mente?
            </p>
            <a
              href="mailto:contacto@ejemplo.com?subject=Tengo%20un%20Proyecto"
              className="inline-flex items-center gap-2 text-chrome/70 hover:text-chrome transition-colors duration-300 text-sm uppercase tracking-widest"
            >
              Hablemos
              <span className="w-12 h-px bg-chrome/40" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
