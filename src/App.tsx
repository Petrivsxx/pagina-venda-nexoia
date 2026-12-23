import { MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { FaqSection } from './components/FaqSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { StickyMobileCta } from './components/StickyMobileCta';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TrialModal } from './components/TrialModal';
import { PricingSection } from './components/ui/pricing';
import { ValueSection } from './components/ValueSection';
import { PLANS, type PlanConfig } from './lib/config';
import {
  trackInitiateCheckout,
  trackLead,
  trackViewContent,
} from './lib/pixel';
import {
  buildCheckoutUrl,
  captureCurrentUtms,
  type UtmParams,
} from './lib/utm';

export default function App() {
  const [trialOpen, setTrialOpen] = useState(false);
  const [utms, setUtms] = useState<UtmParams>({});
  const [selectedCity, setSelectedCity] = useState('Londrina, PR');
  const [selectedNiche, setSelectedNiche] = useState('Clínica');

  useEffect(() => {
    setUtms(captureCurrentUtms());
    trackViewContent('landing_nexo_ia');
  }, []);

  const handleStartTrial = useCallback((source: string) => {
    trackLead(source);
    setTrialOpen(true);
  }, []);

  const getCheckoutUrl = useCallback(
    (plan: PlanConfig) => buildCheckoutUrl(plan.checkoutUrl, utms),
    [utms]
  );

  const handleSelectCheckout = useCallback((plan: PlanConfig) => {
    trackInitiateCheckout(plan.name, plan.billingTotal);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#060609] text-zinc-100">
        <Navbar onStartTrial={handleStartTrial} />

        <main>
          <HeroSection onStartTrial={handleStartTrial} />
          <ValueSection city={selectedCity} niche={selectedNiche} />
          <TestimonialsSection />
          <PricingSection
            plans={PLANS}
            getCheckoutUrl={getCheckoutUrl}
            onSelectCheckout={handleSelectCheckout}
          />
          <FaqSection />
        </main>

        <StickyMobileCta
          hidden={trialOpen}
          onStartTrial={handleStartTrial}
        />

        <TrialModal
          open={trialOpen}
          onClose={() => setTrialOpen(false)}
          getCheckoutUrl={getCheckoutUrl}
          onSelectCheckout={handleSelectCheckout}
          city={selectedCity}
          onCityChange={setSelectedCity}
          onNicheChange={setSelectedNiche}
        />
      </div>
    </MotionConfig>
  );
}
