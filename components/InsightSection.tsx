'use client'

export default function InsightSection() {
  return (
    <section className="section-padding bg-deep-black relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-white/10 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="container-editorial relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Label */}
          <div className="mb-16 md:mb-24 text-center">
            <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-chrome/40">
              03 — Insight
            </span>
          </div>

          {/* Main Insight - Typography as Art */}
          <div className="text-center space-y-12 md:space-y-16">
            <div className="relative">
              {/* Opening Quote */}
              <div className="absolute -top-8 -left-4 md:-left-12 text-8xl md:text-9xl text-chrome/10 font-serif">"</div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light leading-[1.15] tracking-tight">
                <span className="block text-chrome mb-6">
                  No quiero un objeto de lujo.
                </span>
                <span className="block gradient-text text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extralight">
                  Quiero sentir el poder
                </span>
                <span className="block gradient-text text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extralight">
                  que proyecto
                </span>
                <span className="block text-chrome mt-6">
                  cuando me ven con él.
                </span>
              </h2>

              {/* Closing Quote */}
              <div className="absolute -bottom-8 -right-4 md:-right-12 text-8xl md:text-9xl text-chrome/10 font-serif">"</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
