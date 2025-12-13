import HeroSection from '@/components/HeroSection';
import AuthorSection from '@/components/AuthorSection';
import CulturalContext from '@/components/CulturalContext';
import BusinessProblem from '@/components/BusinessProblem';
import InsightSection from '@/components/InsightSection';
import BigIdea from '@/components/BigIdea';
import AIRole from '@/components/AIRole';
import VisualTerritory from '@/components/VisualTerritory';
import SocialActivation from '@/components/SocialActivation';
import AuraArchetypes from '@/components/AuraArchetypes';
import ExpectedResults from '@/components/ExpectedResults';
import ClosingManifesto from '@/components/ClosingManifesto';
import CTASection from '@/components/CTASection';
import Navigation from '@/components/Navigation';
import BackToTop from '@/components/BackToTop';
import PageTransition from '@/components/PageTransition';

export default function Home() {
  return (
    <PageTransition>
      <Navigation />
      <BackToTop />

      <main className="relative">
        {/* Hero - Full Screen */}
        <div id="hero">
          <HeroSection />
        </div>

        {/* Author Introduction */}
        <div id="author">
          <AuthorSection />
        </div>

        {/* 01 - Cultural Context */}
        <div id="context">
          <CulturalContext />
        </div>

        {/* 02 - Business Problem */}
        <div id="problem">
          <BusinessProblem />
        </div>

        {/* 03 - Insight */}
        <div id="insight">
          <InsightSection />
        </div>

        {/* 04 - Big Idea */}
        <div id="idea">
          <BigIdea />
        </div>

        {/* 05 - AI Role */}
        <div id="ai">
          <AIRole />
        </div>

        {/* 06 - Visual Territory */}
        <div id="visual">
          <VisualTerritory />
        </div>

        {/* 07 - Social Activation */}
        <div id="social">
          <SocialActivation />
        </div>

        {/* 08 - Aura Archetypes */}
        <div id="archetypes">
          <AuraArchetypes />
        </div>

        {/* 09 - Expected Results */}
        <div id="results">
          <ExpectedResults />
        </div>

        {/* 10 - Closing Manifesto */}
        <div id="manifesto">
          <ClosingManifesto />
        </div>

        {/* 11 - CTA Section */}
        <div id="cta">
          <CTASection />
        </div>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-deep-black">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div className="space-y-4">
              <h4 className="text-chrome text-sm uppercase tracking-widest">
                Case Study
              </h4>
              <p className="text-white/50 text-sm leading-relaxed">
                Mercedes-Benz G-Class
                <br />
                Campaña híbrida · Social-first
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-chrome text-sm uppercase tracking-widest">
                Disciplinas
              </h4>
              <ul className="text-white/50 text-sm space-y-2">
                <li>Estrategia Cultural</li>
                <li>Dirección Creativa</li>
                <li>IA Generativa</li>
                <li>Social-First Creative</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-chrome text-sm uppercase tracking-widest">
                Contacto
              </h4>
              <div className="text-white/50 text-sm space-y-2">
                <p>Creative & AI Strategist</p>
                <a href="mailto:contacto@ejemplo.com" className="block hover:text-chrome transition-colors">
                  contacto@ejemplo.com
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/30 text-xs">
              © 2025 · Todos los derechos reservados
            </p>
            <p className="text-white/30 text-xs uppercase tracking-widest">
              Diseñado con Claude Code
            </p>
          </div>
        </div>
      </footer>
    </main>
    </PageTransition>
  );
}
