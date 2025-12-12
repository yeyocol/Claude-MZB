'use client'

export default function ResultadosSection() {
  const impactAreas = [
    {
      metric: 'Consideración aspiracional',
      description: 'Aumento en la percepción de la G-Class como símbolo cultural de poder',
      icon: '↑',
    },
    {
      metric: 'Conexión emocional profunda',
      description: 'Vínculo entre identidad personal y el ícono de la marca',
      icon: '♦',
    },
    {
      metric: 'Alto valor de compartidos',
      description: 'Contenido generado por usuarios amplifica el alcance orgánico',
      icon: '⟳',
    },
    {
      metric: 'Reforzamiento cultural del ícono',
      description: 'La G-Class consolida su posición en música, moda y cultura urbana',
      icon: '◆',
    },
  ]

  return (
    <section className="section-padding bg-deep-black relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-chrome/20 to-transparent" />

      <div className="container-editorial relative z-10">
        {/* Section Label */}
        <div className="mb-16 md:mb-24">
          <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-chrome/40">
            09 — Resultados Esperados
          </span>
        </div>

        {/* Section Title */}
        <div className="max-w-4xl mx-auto mb-20 md:mb-32 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-[1.2] tracking-tight text-chrome mb-8">
            Impacto conceptual
          </h2>
          <p className="text-xl md:text-2xl font-light text-chrome/60">
            Medimos el cambio cultural, no solo las métricas.
          </p>
        </div>

        {/* Impact Areas */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 mb-20 md:mb-32">
          {impactAreas.map((area, index) => (
            <div
              key={index}
              className="group relative p-8 md:p-10 lg:p-12 border border-chrome/5 hover:border-chrome/20 bg-gradient-to-br from-white/[0.01] to-transparent transition-all duration-500"
            >
              {/* Icon */}
              <div className="text-6xl md:text-7xl font-light text-chrome/20 mb-6 group-hover:text-chrome/40 transition-colors duration-500">
                {area.icon}
              </div>

              {/* Metric */}
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-light text-white mb-4">
                {area.metric}
              </h3>

              {/* Description */}
              <p className="text-base md:text-lg font-light leading-relaxed text-chrome/60">
                {area.description}
              </p>

              {/* Hover Line */}
              <div className="absolute bottom-0 left-0 w-0 h-px bg-gradient-to-r from-chrome/50 to-transparent group-hover:w-full transition-all duration-700" />
            </div>
          ))}
        </div>

        {/* Visual Data Representation */}
        <div className="max-w-5xl mx-auto">
          <div className="relative h-64 md:h-80 border border-chrome/10 bg-gradient-to-br from-white/[0.01] to-transparent p-8 md:p-12">
            {/* Abstract Graph */}
            <div className="absolute inset-8 md:inset-12">
              {/* Grid */}
              <div className="absolute inset-0 opacity-10">
                <div className="grid grid-cols-5 grid-rows-4 h-full w-full">
                  {[...Array(20)].map((_, i) => (
                    <div key={i} className="border border-chrome/20" />
                  ))}
                </div>
              </div>

              {/* Growth Lines */}
              <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                <path
                  d="M 0 80 Q 25 70, 50 50 T 100 10"
                  stroke="rgba(229, 229, 229, 0.3)"
                  strokeWidth="2"
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M 0 90 Q 25 85, 50 65 T 100 20"
                  stroke="rgba(229, 229, 229, 0.5)"
                  strokeWidth="2"
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {/* Labels */}
              <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-chrome/40 tracking-wider">
                <span>Lanzamiento</span>
                <span>Adopción</span>
                <span>Consolidación</span>
              </div>
            </div>

            {/* Graph Title */}
            <div className="absolute top-8 left-8 md:left-12">
              <p className="text-sm md:text-base font-light text-chrome/60">
                Curva de impacto cultural
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Statement */}
        <div className="max-w-3xl mx-auto mt-20 md:mt-32 text-center">
          <div className="inline-block relative px-8 py-6 border-t border-b border-chrome/20">
            <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-white">
              El éxito no se mide en clics.
              <br />
              Se mide en influencia cultural.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
