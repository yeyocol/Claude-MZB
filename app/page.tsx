import HeroSection from '@/components/HeroSection'
import ContextoSection from '@/components/ContextoSection'
import ProblemaSection from '@/components/ProblemaSection'
import InsightSection from '@/components/InsightSection'
import GranIdeaSection from '@/components/GranIdeaSection'
import RolIASection from '@/components/RolIASection'
import TerritorioVisualSection from '@/components/TerritorioVisualSection'
import ActivacionSocialSection from '@/components/ActivacionSocialSection'
import ArquetiposSection from '@/components/ArquetiposSection'
import ResultadosSection from '@/components/ResultadosSection'
import ManifiestoSection from '@/components/ManifiestoSection'
import CTAsSection from '@/components/CTAsSection'

export default function Home() {
  return (
    <main className="relative">
      <HeroSection />
      <ContextoSection />
      <ProblemaSection />
      <InsightSection />
      <GranIdeaSection />
      <RolIASection />
      <TerritorioVisualSection />
      <ActivacionSocialSection />
      <ArquetiposSection />
      <ResultadosSection />
      <ManifiestoSection />
      <CTAsSection />
    </main>
  )
}
