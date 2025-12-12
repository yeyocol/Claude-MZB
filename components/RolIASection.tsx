'use client'

export default function RolIASection() {
  const iaCapabilities = [
    {
      number: '01',
      text: 'La IA amplifica la presencia del usuario.',
    },
    {
      number: '02',
      text: 'Convierte la identidad en imagen de poder.',
    },
    {
      number: '03',
      text: 'Eleva al usuario al nivel del ícono G-Class.',
    },
    {
      number: '04',
      text: 'Traduce ego y emoción en escenas visuales.',
    },
  ]

  return (
    <section className="section-padding bg-deep-black relative">
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '100px 100px'
        }} />
      </div>

      <div className="container-editorial relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Label */}
          <div className="mb-16 md:mb-24">
            <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-chrome/40">
              05 — El Rol de la IA
            </span>
          </div>

          {/* Main Title */}
          <div className="mb-20 md:mb-32">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-[1.2] tracking-tight text-chrome mb-8">
              Un espejo de identidad y poder
            </h2>
            <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-chrome/60 max-w-4xl">
              La IA no es una herramienta técnica.
              Es un amplificador cultural que traduce quién eres
              en la presencia que proyectas.
            </p>
          </div>

          {/* Capabilities Grid */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
            {iaCapabilities.map((capability, index) => (
              <div
                key={index}
                className="group relative p-8 md:p-10 lg:p-12 border border-chrome/10 hover:border-chrome/30 transition-all duration-500 bg-gradient-to-br from-white/[0.02] to-transparent"
              >
                {/* Number */}
                <div className="text-6xl md:text-7xl font-extralight text-chrome/10 mb-6 group-hover:text-chrome/20 transition-colors duration-500">
                  {capability.number}
                </div>

                {/* Text */}
                <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-chrome">
                  {capability.text}
                </p>

                {/* Hover Accent */}
                <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-chrome to-transparent group-hover:w-full transition-all duration-700" />
              </div>
            ))}
          </div>

          {/* Bottom Statement */}
          <div className="mt-20 md:mt-32 text-center">
            <div className="inline-block relative">
              <p className="text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed text-white/90 px-8 py-6 border-l border-r border-chrome/20">
                Estratégico. Humano. Aspiracional.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
