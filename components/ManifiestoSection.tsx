'use client'

export default function ManifiestoSection() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center bg-black overflow-hidden">
      {/* Radial Gradient Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-editorial text-center">
        <div className="max-w-5xl mx-auto space-y-12 md:space-y-16">
          {/* Section Label */}
          <div className="mb-8">
            <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-chrome/30">
              10 — Manifiesto
            </span>
          </div>

          {/* Main Statement */}
          <div className="space-y-8 md:space-y-12">
            <h2 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light leading-[1.1] tracking-tighter">
              <span className="block gradient-text">La G-Class</span>
              <span className="block gradient-text">no te acompaña.</span>
            </h2>

            <div className="h-px w-32 bg-gradient-to-r from-transparent via-chrome/50 to-transparent mx-auto" />

            <h2 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light leading-[1.1] tracking-tighter">
              <span className="block text-white">Te define.</span>
            </h2>
          </div>

          {/* Supporting Text */}
          <div className="mt-20 md:mt-24">
            <p className="text-lg md:text-xl lg:text-2xl font-light text-chrome/60 max-w-3xl mx-auto leading-relaxed">
              Este case study demuestra cómo la estrategia cultural,
              la dirección creativa y la IA generativa convergen
              para crear campañas que no venden productos,
              sino que construyen íconos.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-deep-black to-transparent" />
    </section>
  )
}
