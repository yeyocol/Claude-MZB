'use client'

export default function CTAsSection() {
  const ctas = [
    {
      tag: 'Servicios',
      title: '¿Quieres construir campañas donde la creatividad, la estrategia y la IA se unan?',
      buttonText: 'Consultar servicios',
      buttonStyle: 'bg-white text-black hover:bg-chrome',
      href: '#servicios',
    },
    {
      tag: 'Educación',
      title: 'Aprende a crear casos, campañas y universos visuales como este.',
      buttonText: 'Ver cursos y formación',
      buttonStyle: 'bg-transparent border-2 border-white text-white hover:bg-white hover:text-black',
      href: '#cursos',
    },
  ]

  return (
    <section className="section-padding bg-deep-black border-t border-white/5">
      <div className="container-editorial">
        <div className="max-w-6xl mx-auto">
          {/* Author Section */}
          <div className="mb-20 md:mb-32 text-center">
            <div className="inline-block space-y-6">
              {/* Author Avatar Placeholder */}
              <div className="w-24 h-24 md:w-32 md:h-32 mx-auto rounded-full bg-gradient-to-br from-zinc-800 to-zinc-900 border border-chrome/20" />

              {/* Author Title */}
              <div className="space-y-3">
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-light text-white">
                  Creative & AI Strategist
                </h3>
                <p className="text-base md:text-lg font-light text-chrome/60">
                  Director Creativo
                </p>
              </div>

              {/* Specializations */}
              <div className="max-w-2xl mx-auto pt-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                  {[
                    'Estrategia cultural',
                    'Dirección creativa',
                    'Campañas social-first',
                    'IA generativa',
                  ].map((spec, index) => (
                    <div
                      key={index}
                      className="text-sm md:text-base font-light text-chrome/70 py-2 px-4 border border-chrome/10 hover:border-chrome/30 transition-colors duration-300"
                    >
                      {spec}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* CTAs Grid */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-16 md:mb-20">
            {ctas.map((cta, index) => (
              <div
                key={index}
                className="group relative p-8 md:p-10 lg:p-12 border border-chrome/10 hover:border-chrome/30 bg-gradient-to-br from-white/[0.02] to-transparent transition-all duration-500"
              >
                {/* Tag */}
                <div className="mb-6">
                  <span className="text-xs tracking-[0.2em] uppercase text-chrome/40">
                    {cta.tag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-chrome mb-8">
                  {cta.title}
                </h3>

                {/* Button */}
                <a
                  href={cta.href}
                  className={`inline-block px-8 py-4 text-sm md:text-base font-light tracking-wide transition-all duration-300 ${cta.buttonStyle}`}
                >
                  {cta.buttonText}
                </a>

                {/* Hover Accent */}
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-chrome to-transparent group-hover:w-full transition-all duration-700" />
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="text-center pt-12 border-t border-chrome/10">
            <a
              href="#contacto"
              className="inline-block text-lg md:text-xl font-light text-chrome/70 hover:text-white transition-colors duration-300 tracking-wide"
            >
              Hablemos →
            </a>
          </div>

          {/* Footer Info */}
          <div className="mt-20 md:mt-24 text-center space-y-4">
            <p className="text-sm font-light text-chrome/40 tracking-wider">
              Mercedes-Benz G-Class Case Study
            </p>
            <p className="text-xs font-light text-chrome/30 tracking-wider">
              2024 — Campaña híbrida social-first
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
