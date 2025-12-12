'use client'

export default function ActivacionSocialSection() {
  const sequence = [
    {
      step: '01',
      title: 'Presencia neutra',
      description: 'El usuario en su entorno cotidiano',
    },
    {
      step: '02',
      title: 'Aparición de la G-Class',
      description: 'El ícono entra en escena',
    },
    {
      step: '03',
      title: 'Transformación del entorno',
      description: 'El espacio se reconfigura visualmente',
    },
    {
      step: '04',
      title: 'Revelación del aura',
      description: 'El usuario asume su nueva presencia',
    },
    {
      step: '05',
      title: 'Cierre con manifiesto',
      description: '"No manejas una G. Te conviertes en una."',
    },
  ]

  return (
    <section className="section-padding bg-deep-black">
      <div className="container-editorial">
        {/* Section Label */}
        <div className="mb-16 md:mb-24">
          <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-chrome/40">
            07 — Activación Social-First
          </span>
        </div>

        {/* Section Title */}
        <div className="max-w-5xl mx-auto mb-20 md:mb-32">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-[1.2] tracking-tight text-chrome mb-8">
            G-AURA REVEAL
          </h2>
          <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-chrome/70">
            El formato central. Un Reel / TikTok que transforma
            identidad en presencia visual.
          </p>
        </div>

        {/* Sequence Flow */}
        <div className="max-w-6xl mx-auto mb-20 md:mb-32">
          <div className="space-y-8 md:space-y-12">
            {sequence.map((item, index) => (
              <div
                key={index}
                className="group flex flex-col md:flex-row gap-6 md:gap-12 items-start border-l-2 border-chrome/10 hover:border-chrome/40 pl-8 md:pl-12 py-4 transition-all duration-500"
              >
                {/* Step Number */}
                <div className="text-6xl md:text-7xl lg:text-8xl font-extralight text-chrome/10 group-hover:text-chrome/20 transition-colors duration-500 min-w-[120px]">
                  {item.step}
                </div>

                {/* Content */}
                <div className="flex-1 space-y-3">
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-light text-white">
                    {item.title}
                  </h3>
                  <p className="text-lg md:text-xl font-light text-chrome/60">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Mockups */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-12 max-w-5xl mx-auto">
          {[1, 2, 3].map((mockup) => (
            <div key={mockup} className="group">
              {/* Vertical Phone Mockup */}
              <div className="relative aspect-[9/16] bg-black border-4 border-zinc-800 rounded-[2.5rem] overflow-hidden shadow-2xl">
                {/* Screen Content */}
                <div className="absolute inset-2 bg-gradient-to-br from-zinc-900 via-black to-zinc-900 rounded-[2rem] overflow-hidden">
                  {/* Simulated Content */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center space-y-4 px-6">
                      <div className="w-16 h-16 mx-auto bg-gradient-to-br from-chrome/20 to-transparent rounded-full" />
                      <div className="h-1 w-24 bg-chrome/20 mx-auto" />
                      <div className="h-1 w-16 bg-chrome/10 mx-auto" />
                    </div>
                  </div>

                  {/* Frame Label */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-[10px] tracking-wider uppercase text-chrome/40">
                      Frame {mockup}
                    </span>
                  </div>
                </div>

                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-6 bg-black rounded-b-2xl" />
              </div>

              {/* Caption */}
              <p className="text-sm md:text-base font-light text-chrome/60 text-center mt-6">
                {mockup === 1 && 'Momento de transformación'}
                {mockup === 2 && 'Revelación del aura'}
                {mockup === 3 && 'Manifestación final'}
              </p>
            </div>
          ))}
        </div>

        {/* Format Details */}
        <div className="max-w-4xl mx-auto mt-20 md:mt-32 text-center">
          <div className="inline-flex flex-col md:flex-row gap-8 md:gap-12 items-center justify-center">
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-light text-white">9:16</div>
              <div className="text-sm tracking-wider uppercase text-chrome/40">Formato vertical</div>
            </div>
            <div className="hidden md:block w-px h-16 bg-chrome/20" />
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-light text-white">15-30s</div>
              <div className="text-sm tracking-wider uppercase text-chrome/40">Duración óptima</div>
            </div>
            <div className="hidden md:block w-px h-16 bg-chrome/20" />
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-light text-white">IG + TikTok</div>
              <div className="text-sm tracking-wider uppercase text-chrome/40">Plataformas</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
