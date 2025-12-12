'use client'

import { useEffect, useState } from 'react'

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative h-screen w-full overflow-hidden bg-deep-black">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black z-10" />
        <div className="w-full h-full bg-gradient-to-br from-zinc-900 to-black relative">
          {/* Placeholder for hero image */}
          <div className="absolute inset-0 flex items-center justify-center opacity-20">
            <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiMxMTEiLz48L3N2Zz4=')] bg-cover bg-center" />
          </div>
          {/* Simulated silhouette */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[70%] bg-gradient-to-t from-black via-zinc-800/30 to-transparent" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center px-6 md:px-12">
        <div className={`max-w-6xl mx-auto text-center transition-all duration-1500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          {/* Title */}
          <h1 className="editorial-title mb-8 md:mb-12">
            <span className="block gradient-text">NO MANEJAS</span>
            <span className="block gradient-text">UNA G.</span>
            <span className="block gradient-text mt-4 md:mt-6">TE CONVIERTES</span>
            <span className="block gradient-text">EN UNA.</span>
          </h1>

          {/* Subtitle */}
          <p className="editorial-subtitle max-w-3xl mx-auto mt-8 md:mt-12 text-chrome-dark">
            La G-Class como objeto cultural de poder, moda y presencia.
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className={`absolute bottom-12 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex flex-col items-center gap-3">
            <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-chrome/50 to-transparent animate-pulse" />
            <span className="text-xs tracking-[0.3em] uppercase text-chrome/40">Scroll</span>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-deep-black to-transparent z-20" />
    </section>
  )
}
