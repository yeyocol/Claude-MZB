'use client'

export default function ContextoSection() {
  return (
    <section className="section-padding bg-deep-black border-t border-white/5">
      <div className="container-editorial">
        <div className="max-w-4xl mx-auto">
          {/* Section Label */}
          <div className="mb-16 md:mb-24">
            <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-chrome/40">
              01 — Contexto Cultural
            </span>
          </div>

          {/* Editorial Text */}
          <div className="space-y-8 md:space-y-12">
            <p className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-light leading-[1.3] tracking-tight text-chrome">
              "La G-Class dejó de ser un vehículo.
            </p>
            <p className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-light leading-[1.3] tracking-tight text-chrome">
              Hoy es una imagen, una señal, una presencia.
            </p>
            <p className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-light leading-[1.3] tracking-tight text-chrome">
              En la música, en la moda y en la cultura urbana,
            </p>
            <p className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-light leading-[1.3] tracking-tight text-chrome">
              no se conduce: se encarna."
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
