'use client';

import { motion } from 'framer-motion';

export default function InsightSection() {
  return (
    <section className="section-padding section-gap bg-gradient-to-b from-deep-black via-gray-900/10 to-deep-black relative">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-chrome/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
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
              03 — Insight
            </p>
            <div className="h-px w-full bg-gradient-to-r from-chrome/20 to-transparent" />
          </motion.div>

          {/* Main Insight Quote */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="relative"
          >
            <div className="border-l-2 border-chrome/40 pl-8 md:pl-12">
              <blockquote className="editorial-quote text-white space-y-6">
                <p>
                  "No quiero un objeto de lujo.
                </p>
                <p className="text-chrome">
                  Quiero sentir el poder que proyecto cuando me ven con él."
                </p>
              </blockquote>
            </div>

            {/* Quote Mark */}
            <div className="absolute -top-8 -left-4 text-chrome/10 text-[150px] leading-none font-serif">
              "
            </div>
          </motion.div>

          {/* Visual Accent */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="flex items-center justify-center gap-4"
          >
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-chrome/20" />
            <div className="w-2 h-2 bg-chrome/40 rotate-45" />
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-chrome/20" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
