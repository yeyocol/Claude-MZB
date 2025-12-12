'use client';

import { motion } from 'framer-motion';

export default function BigIdea() {
  return (
    <section className="section-padding section-gap bg-deep-black relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-chrome/[0.02] to-transparent" />

      <div className="max-w-6xl mx-auto relative z-10">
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
              04 — Gran Idea
            </p>
            <div className="h-px w-full bg-gradient-to-r from-chrome/20 to-transparent" />
          </motion.div>

          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="text-center space-y-12"
          >
            <h2 className="editorial-title text-chrome">
              <span className="block">NO MANEJAS</span>
              <span className="block">UNA G.</span>
              <span className="block mt-8">TE CONVIERTES</span>
              <span className="block">EN UNA.</span>
            </h2>

            <div className="h-px w-32 bg-chrome/40 mx-auto" />

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.6 }}
              className="text-2xl md:text-3xl font-light text-white/80 max-w-2xl mx-auto leading-relaxed"
            >
              La G-Class no se usa.
              <br />
              <span className="text-chrome">Te transforma.</span>
            </motion.p>
          </motion.div>

          {/* Visual Grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.8 }}
            className="grid grid-cols-3 gap-px bg-chrome/10 mt-20"
          >
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="aspect-square bg-gradient-to-br from-gray-900 to-black flex items-center justify-center"
              >
                <div className="text-chrome/20 text-center">
                  <div className="text-4xl mb-2">◆</div>
                  <p className="text-xs uppercase tracking-widest">Visual {i}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
