/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Home, Sparkles, ArrowRight } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import SavingsCalculator from './components/SavingsCalculator';
import FAQ from './components/FAQ';
import QuoteForm from './components/QuoteForm';
import Footer from './components/Footer';

// PageHeader helper for secondary/subpages
const PageHeader = ({ title, subtitle, badge }: { title: string; subtitle: string; badge?: string }) => (
  <div className="bg-gradient-to-b from-slate-950 to-slate-900 border-b border-slate-800/80 py-16 sm:py-24 text-center relative overflow-hidden mt-16 sm:mt-20">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-solar/5 rounded-full blur-3xl pointer-events-none" />
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
      {badge && (
        <span className="inline-flex items-center space-x-1.5 bg-slate-900/80 border border-slate-800 px-3 py-1 rounded-full text-xs font-semibold text-solar font-mono">
          <span className="h-1.5 w-1.5 bg-solar rounded-full animate-pulse" />
          <span>{badge}</span>
        </span>
      )}
      <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight font-display">
        {title}
      </h1>
      <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto">
        {subtitle}
      </p>
    </div>
  </div>
);

// Breadcrumb helper for secondary/subpages
const Breadcrumb = ({ pageName, onNavigate }: { pageName: string; onNavigate: (pageId: string) => void }) => (
  <div className="bg-slate-950/60 border-b border-slate-800/40 py-3 relative z-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center space-x-2 text-xs font-mono text-slate-400">
      <button 
        onClick={() => onNavigate('home')} 
        className="hover:text-solar flex items-center gap-1 transition-colors cursor-pointer"
      >
        <Home className="h-3.5 w-3.5" />
        Home
      </button>
      <span>/</span>
      <span className="text-solar-light font-bold capitalize">{pageName}</span>
    </div>
  </div>
);

export default function App() {
  const [activePage, setActivePage] = useState<string>('home');

  // Automatically scroll to top on page switches if not a homepage anchor
  useEffect(() => {
    if (activePage === 'home') return;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activePage]);

  const handleNavigate = (pageId: string) => {
    // Scroll smoothly to target element if it exists on the home page
    const sectionIds = ['benefits', 'services', 'process', 'why-us', 'calculator', 'gallery', 'faq', 'contact'];
    
    if (pageId === 'hero' || pageId === 'home') {
      setActivePage('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (sectionIds.includes(pageId)) {
      setActivePage('home');
      setTimeout(() => {
        const el = document.getElementById(pageId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 80);
    } else {
      setActivePage(pageId);
    }
  };

  return (
    <div id="pvcraft-app" className="min-h-screen bg-slate-100 flex flex-col antialiased text-slate-800 selection:bg-solar selection:text-white">
      {/* Header / Sticky Nav */}
      <Header onNavigate={handleNavigate} activePage={activePage} />

      {/* Main Content Area with Route Transitions */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {activePage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            >
              {/* 1. Hero Showcase */}
              <Hero onNavigate={handleNavigate} />

              {/* 2. Key Benefits */}
              <Benefits />

              {/* 3. Solar Solutions & Services */}
              <Services />

              {/* 4. Streamlined Journey Process */}
              <HowItWorks />

              {/* 5. Trust Signals & Authority Credentials */}
              <WhyChooseUs />

              {/* 6. Client Success Testimonials */}
              <Testimonials />

              {/* 7. Interactive Energy Savings Estimator */}
              <SavingsCalculator />

              {/* 8. Past Projects Portfolio Showcase */}
              <Gallery />

              {/* 9. Educational FAQ list */}
              <FAQ />

              {/* 10. Free Diagnostic Proposal Form */}
              <QuoteForm />
            </motion.div>
          )}

          {activePage === 'benefits' && (
            <motion.div
              key="benefits"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <PageHeader 
                title="Smarter Energy Independence" 
                subtitle="Lock in permanent energy autonomy, shield your residential or commercial property from volatile grid inflation, and slash emissions by up to 70%."
                badge="Solar Benefits"
              />
              <Breadcrumb pageName="Benefits" onNavigate={handleNavigate} />
              <Benefits />
              
              {/* Secondary Actions on Benefits Page */}
              <section className="py-16 bg-slate-950 text-center border-t border-slate-800/60">
                <div className="max-w-4xl mx-auto px-4">
                  <h3 className="text-2xl font-bold text-white mb-4">Ready to lock in utility savings?</h3>
                  <p className="text-slate-400 mb-8 max-w-lg mx-auto text-sm">
                    Find out how much money you can save with a custom solar panel installation tailored to your regional power rates and solar exposure.
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button 
                      onClick={() => handleNavigate('calculator')}
                      className="bg-solar hover:bg-yellow-400 text-slate-950 font-bold px-6 py-3 rounded-xl text-sm transition-all shadow-lg shadow-solar/15 cursor-pointer"
                    >
                      Use Energy Savings Calculator
                    </button>
                    <button 
                      onClick={() => handleNavigate('contact')}
                      className="bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-all cursor-pointer"
                    >
                      Request Free Proposal
                    </button>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {activePage === 'services' && (
            <motion.div
              key="services"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <PageHeader 
                title="Custom Solar Architecture" 
                subtitle="From high-efficiency rooftop monocrystalline arrays to smart hybrid backup battery storage, our certified engineers craft robust power solutions."
                badge="Solar Solutions"
              />
              <Breadcrumb pageName="Services" onNavigate={handleNavigate} />
              <Services />

              {/* Dedicated Services Extra Brand Showcase Section */}
              <section className="py-20 bg-slate-950 border-t border-slate-800/60 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                      <span className="text-xs font-bold text-solar uppercase tracking-widest font-mono">Premium Hardware Only</span>
                      <h3 className="text-3xl font-extrabold text-white tracking-tight font-display">
                        Engineered with Tier-1 Technology
                      </h3>
                      <p className="text-slate-400 leading-relaxed text-sm">
                        We source strictly from global leaders of silicon and battery craft. This ensures your residential microgrid or commercial solar station maintains optimum solar conversion rates and flawless grid syncing over its 25+ year lifespan.
                      </p>
                      <ul className="space-y-3.5 text-sm text-slate-300">
                        <li className="flex items-center gap-3">
                          <span className="h-2 w-2 bg-solar rounded-full" />
                          <span><strong>Monocrystalline PV Modules</strong>: Tata Power Solar, Waaree & Adani Green</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <span className="h-2 w-2 bg-solar rounded-full" />
                          <span><strong>Microinverters & String Tech</strong>: Sungrow, Growatt & Enphase</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <span className="h-2 w-2 bg-solar rounded-full" />
                          <span><strong>LiFePO4 Storage Banks</strong>: Customized modular battery stacks</span>
                        </li>
                      </ul>
                    </div>
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-6">
                      <h4 className="text-lg font-bold text-white">Need a custom LIDAR shade model?</h4>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        We generate exact virtual 3D shade reports of your rooftop space using regional LIDAR map coordinates, ensuring maximum year-round generation potential.
                      </p>
                      <button
                        onClick={() => handleNavigate('contact')}
                        className="w-full bg-solar hover:bg-yellow-400 text-slate-950 font-bold py-3.5 rounded-xl text-sm transition-all shadow-lg cursor-pointer"
                      >
                        Request Virtual Site Audit
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {activePage === 'process' && (
            <motion.div
              key="process"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <PageHeader 
                title="The Journey to Autonomy" 
                subtitle="We have simplified the transition. Our in-house team guides you effortlessly from structural modeling and net-metering licensing to local subsidy clearance."
                badge="The Journey Process"
              />
              <Breadcrumb pageName="Process" onNavigate={handleNavigate} />
              <HowItWorks />

              {/* Process Extra Guarantee Section */}
              <section className="py-16 bg-slate-950 text-center border-t border-slate-800/60">
                <div className="max-w-4xl mx-auto px-4 space-y-4">
                  <h3 className="text-2xl font-bold text-white">Full Turnkey Accountability</h3>
                  <p className="text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
                    Unlike other sales agencies, we don't sub-contract your installation. Our in-house team of certified electricians, structural engineers, and compliance experts handle every single step directly.
                  </p>
                  <button 
                    onClick={() => handleNavigate('contact')}
                    className="inline-flex items-center bg-solar hover:bg-yellow-400 text-slate-950 font-bold px-6 py-3 rounded-xl text-sm transition-all shadow-lg cursor-pointer"
                  >
                    Begin Your Site Survey
                    <ArrowRight className="ml-1.5 h-4 w-4" />
                  </button>
                </div>
              </section>
            </motion.div>
          )}

          {activePage === 'why-us' && (
            <motion.div
              key="why-us"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <PageHeader 
                title="The PVCraft Solution Standard" 
                subtitle="Discover how local engineering expertise, physical integrity, certified master installers, and transparent metrics define our industry footprint."
                badge="Authority & Trust"
              />
              <Breadcrumb pageName="Why Us" onNavigate={handleNavigate} />
              <WhyChooseUs />

              {/* Extra why us details */}
              <section className="py-16 bg-slate-950 border-t border-slate-800/60">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                  <div className="space-y-6">
                    <span className="text-xs font-bold text-solar uppercase tracking-widest font-mono">Our Credentials</span>
                    <h3 className="text-3xl font-extrabold text-white font-display">A Partner You Can Rely On</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      PVCraft Solution is a fully certified MNRE (Ministry of New and Renewable Energy) channel partner. Our physical operations are anchored on the Golf Course Road in Gurugram, and we service homeowners and corporate offices across Northern and Western India.
                    </p>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-6">
                    <h4 className="text-lg font-bold text-white">Interested in virtual structural modeling?</h4>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      We offer free, zero-obligation virtual home modeling using active satellite data to map your rooftop solar capacity exactly.
                    </p>
                    <button 
                      onClick={() => handleNavigate('contact')}
                      className="w-full bg-solar hover:bg-yellow-400 text-slate-950 font-bold py-3.5 rounded-xl text-sm transition-all cursor-pointer"
                    >
                      Connect with our Engineers
                    </button>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {activePage === 'calculator' && (
            <motion.div
              key="calculator"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <PageHeader 
                title="Energy Savings Estimator" 
                subtitle="Calculate your precise PM-Surya Ghar national solar subsidy, approximate installation costs, monthly solar generation, and ROI instantly."
                badge="Interactive ROI Tool"
              />
              <Breadcrumb pageName="Calculator" onNavigate={handleNavigate} />
              <SavingsCalculator />
            </motion.div>
          )}

          {activePage === 'gallery' && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <PageHeader 
                title="Past Projects Portfolio" 
                subtitle="Explore detailed showcases of residential villas and commercial rooftop plants actively producing clean, independent energy across our partner cities."
                badge="Installed Showcases"
              />
              <Breadcrumb pageName="Projects" onNavigate={handleNavigate} />
              <Gallery />

              {/* Extra portfolio actions */}
              <section className="py-16 bg-slate-950 text-center border-t border-slate-800/60">
                <div className="max-w-4xl mx-auto px-4 space-y-6">
                  <h3 className="text-2xl font-bold text-white">Want to see equivalent systems in your area?</h3>
                  <p className="text-slate-400 text-sm leading-relaxed max-w-xl mx-auto">
                    We can connect you with existing solar homeowners in your neighborhood so you can verify real performance metrics and construction quality firsthand.
                  </p>
                  <button 
                    onClick={() => handleNavigate('contact')}
                    className="bg-solar hover:bg-yellow-400 text-slate-950 font-bold px-6 py-3 rounded-xl text-sm transition-all shadow-lg cursor-pointer"
                  >
                    Schedule a Local Project Visit
                  </button>
                </div>
              </section>
            </motion.div>
          )}

          {activePage === 'faq' && (
            <motion.div
              key="faq"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <PageHeader 
                title="Frequently Asked Questions" 
                subtitle="Get clear, direct answers regarding net-metering cycles, PM-Surya Ghar national subsidy payouts, panel lifespans, and financing plans."
                badge="Solar Knowledgebase"
              />
              <Breadcrumb pageName="FAQ" onNavigate={handleNavigate} />
              <FAQ />
            </motion.div>
          )}

          {activePage === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <PageHeader 
                title="Request a Free Proposal" 
                subtitle="Fill out our quick diagnostic assessment form, and our certified design engineers will build a customized 3D solar model for your property."
                badge="Request Proposal"
              />
              <Breadcrumb pageName="Contact" onNavigate={handleNavigate} />
              <QuoteForm />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 11. Custom Legal Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

