'use client'

export default function GranIdeaSection() {
  return (
    <section className="section-padding bg-soft-black">
      <div className="container-editorial">
        <div className="max-w-5xl mx-auto">
          {/* Section Label */}
          <div className="mb-16 md:mb-24 text-center">
            <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-chrome/40">
              04 — Gran Idea
            </span>
          </div>

          {/* Main Campaign Line */}
          <div className="text-center mb-20 md:mb-32">
            <h2 className="editorial-title gradient-text mb-12 md:mb-16">
              <span className="block">NO MANEJAS</span>
              <span className="block">UNA G.</span>
              <span className="block mt-6 md:mt-8">TE CONVIERTES</span>
              <span className="block">EN UNA.</span>
            </h2>
          </div>

          {/* Supporting Statement */}
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-chrome/50 to-transparent mx-auto" />

            <p className="text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed tracking-tight text-chrome/90">
              La G-Class no se usa.
            </p>
            <p className="text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed tracking-tight text-white">
              Te transforma.
            </p>

            <div className="h-px w-24 bg-gradient-to-r from-transparent via-chrome/50 to-transparent mx-auto mt-8" />
          </div>
        </div>
      </div>
    </section>
  )
}
