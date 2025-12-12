'use client'

export default function TerritorioVisualSection() {
  const visualElements = [
    {
      title: 'Negro Profundo',
      description: 'Fondo de misterio y poder',
    },
    {
      title: 'Cromo',
      description: 'Reflejos de lujo y presencia',
    },
    {
      title: 'Sombras Duras',
      description: 'Contraste dramático y dominante',
    },
    {
      title: 'Low-Angle',
      description: 'Perspectiva de grandeza',
    },
    {
      title: 'Street Luxury',
      description: 'Cultura urbana elevada',
    },
    {
      title: 'Aura Visual',
      description: 'Energía que trasciende lo físico',
    },
  ]

  return (
    <section className="section-padding bg-soft-black">
      <div className="container-editorial">
        {/* Section Label */}
        <div className="mb-16 md:mb-24">
          <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-chrome/40">
            06 — Territorio Visual
          </span>
        </div>

        {/* Section Title */}
        <div className="max-w-4xl mx-auto mb-20 md:mb-32 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-[1.2] tracking-tight text-chrome mb-8">
            Una dirección de arte consistente
          </h2>
          <p className="text-xl md:text-2xl font-light text-chrome/60">
            Estética de campaña global. Lujo cultural.
          </p>
        </div>

        {/* Visual Elements Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-20 md:mb-32">
          {visualElements.map((element, index) => (
            <div
              key={index}
              className="group relative aspect-[4/5] overflow-hidden border border-chrome/10 hover:border-chrome/30 transition-all duration-500"
            >
              {/* Placeholder Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-black to-zinc-900">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <h3 className="text-xl md:text-2xl font-light text-white mb-2">
                  {element.title}
                </h3>
                <p className="text-sm md:text-base font-light text-chrome/70">
                  {element.description}
                </p>
              </div>

              {/* Index Number */}
              <div className="absolute top-6 right-6 text-4xl md:text-5xl font-extralight text-white/10 group-hover:text-white/20 transition-colors duration-500">
                {String(index + 1).padStart(2, '0')}
              </div>
            </div>
          ))}
        </div>

        {/* Large Featured Image */}
        <div className="relative aspect-[21/9] overflow-hidden border border-chrome/10">
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-black to-zinc-800">
            {/* Simulated G-Class Silhouette */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-[70%] h-[60%]">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-zinc-700/30 to-transparent" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-2/3 bg-gradient-radial from-white/5 via-transparent to-transparent" />
              </div>
            </div>
          </div>

          {/* Caption */}
          <div className="absolute bottom-8 left-8 right-8">
            <p className="text-lg md:text-xl font-light text-chrome/80 max-w-2xl">
              Cada pieza visual refuerza la presencia cultural de la G-Class.
              No es publicidad. Es arte editorial.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
