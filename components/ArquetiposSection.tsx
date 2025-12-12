'use client'

export default function ArquetiposSection() {
  const arquetipos = [
    {
      name: 'The Mogul',
      phrase: 'El poder no se negocia. Se proyecta.',
      gradient: 'from-yellow-900/20 via-amber-900/10 to-transparent',
      accent: 'border-amber-500/30',
    },
    {
      name: 'The Icon',
      phrase: 'No busco atención. La comando.',
      gradient: 'from-purple-900/20 via-fuchsia-900/10 to-transparent',
      accent: 'border-fuchsia-500/30',
    },
    {
      name: 'The Shadow',
      phrase: 'Mi presencia habla antes que yo.',
      gradient: 'from-slate-900/20 via-zinc-900/10 to-transparent',
      accent: 'border-slate-500/30',
    },
    {
      name: 'The Dominant',
      phrase: 'Donde llego, el espacio se reorganiza.',
      gradient: 'from-red-900/20 via-rose-900/10 to-transparent',
      accent: 'border-red-500/30',
    },
    {
      name: 'The Untouchable',
      phrase: 'No compito. Existo en otra dimensión.',
      gradient: 'from-blue-900/20 via-cyan-900/10 to-transparent',
      accent: 'border-cyan-500/30',
    },
  ]

  return (
    <section className="section-padding bg-soft-black">
      <div className="container-editorial">
        {/* Section Label */}
        <div className="mb-16 md:mb-24">
          <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-chrome/40">
            08 — Arquetipos de Aura
          </span>
        </div>

        {/* Section Title */}
        <div className="max-w-4xl mx-auto mb-20 md:mb-32 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-[1.2] tracking-tight text-chrome mb-8">
            Cinco identidades de poder
          </h2>
          <p className="text-xl md:text-2xl font-light text-chrome/60">
            Cada arquetipo representa una forma única
            de encarnar la G-Class.
          </p>
        </div>

        {/* Arquetipos Grid */}
        <div className="space-y-8 md:space-y-12">
          {arquetipos.map((arquetipo, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden border ${arquetipo.accent} hover:border-opacity-60 transition-all duration-700`}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${arquetipo.gradient} opacity-50 group-hover:opacity-100 transition-opacity duration-700`} />

              {/* Content */}
              <div className="relative grid md:grid-cols-2 gap-8 md:gap-12 p-8 md:p-12 lg:p-16">
                {/* Left: Visual */}
                <div className="aspect-[4/5] md:aspect-square bg-gradient-to-br from-zinc-900 via-black to-zinc-900 relative overflow-hidden">
                  {/* Placeholder for archetype image */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-8xl md:text-9xl font-extralight text-white/5 group-hover:text-white/10 transition-colors duration-700">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                  </div>

                  {/* Simulated silhouette */}
                  <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black via-transparent to-transparent" />

                  {/* Archetype Name Overlay */}
                  <div className="absolute bottom-8 left-8 right-8">
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-light text-white">
                      {arquetipo.name}
                    </h3>
                  </div>
                </div>

                {/* Right: Phrase */}
                <div className="flex items-center justify-center">
                  <div className="space-y-6">
                    <div className="text-7xl md:text-8xl text-chrome/10 font-light">"</div>
                    <p className="text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed text-chrome">
                      {arquetipo.phrase}
                    </p>
                    <div className="text-7xl md:text-8xl text-chrome/10 font-light text-right">"</div>
                  </div>
                </div>
              </div>

              {/* Bottom Accent Line */}
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-chrome via-white to-transparent group-hover:w-full transition-all duration-1000" />
            </div>
          ))}
        </div>

        {/* Bottom Statement */}
        <div className="max-w-3xl mx-auto mt-20 md:mt-32 text-center">
          <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-chrome/80">
            Cada usuario elige su arquetipo.
            <br />
            La IA lo transforma en imagen.
          </p>
        </div>
      </div>
    </section>
  )
}
