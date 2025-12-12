'use client'

export default function ProblemaSection() {
  return (
    <section className="section-padding bg-soft-black">
      <div className="container-editorial">
        <div className="max-w-5xl mx-auto">
          {/* Section Label */}
          <div className="mb-16 md:mb-24">
            <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-chrome/40">
              02 — Problema de Comunicación
            </span>
          </div>

          {/* Main Statement */}
          <div className="mb-20 md:mb-32">
            <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light leading-[1.2] tracking-tight text-chrome mb-12">
              "El lujo extremo sigue comunicándose desde la ingeniería,
            </h2>
            <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light leading-[1.2] tracking-tight text-chrome">
              mientras las nuevas audiencias lo viven desde el ego,
              la emoción y la imagen."
            </h2>
          </div>

          {/* Gap Visualization */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 lg:gap-24">
            {/* Traditional Communication */}
            <div className="space-y-6 border-l-2 border-chrome/20 pl-8">
              <h3 className="text-lg md:text-xl font-light tracking-wide text-chrome/60">
                Comunicación tradicional
              </h3>
              <ul className="space-y-4 text-base md:text-lg text-chrome/80 font-light">
                <li>Prestaciones técnicas</li>
                <li>Ingeniería alemana</li>
                <li>Capacidad off-road</li>
                <li>Lujo funcional</li>
              </ul>
            </div>

            {/* Cultural Consumption */}
            <div className="space-y-6 border-l-2 border-white pl-8">
              <h3 className="text-lg md:text-xl font-light tracking-wide text-white">
                Consumo cultural
              </h3>
              <ul className="space-y-4 text-base md:text-lg text-white font-light">
                <li>Proyección de poder</li>
                <li>Status visual</li>
                <li>Identidad aspiracional</li>
                <li>Presencia dominante</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
