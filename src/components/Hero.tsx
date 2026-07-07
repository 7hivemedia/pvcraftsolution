import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Award, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

const slides = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=800&q=80",
    title: "The Oberoi Villa",
    location: "Gurugram, Haryana",
    capacity: "12.4 kW DC System",
    panels: "32 Tata Power Modules"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80",
    title: "Mehrauli Retail Square",
    location: "New Delhi, NCR",
    capacity: "85.6 kW Commercial Plant",
    panels: "210 Adani Solar Modules"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1620038614049-db07f2027b52?auto=format&fit=crop&w=800&q=80",
    title: "The Koramangala Residency",
    location: "Bengaluru, Karnataka",
    capacity: "9.2 kW Rooftop Grid",
    panels: "24 Loom Solar Modules"
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80",
    title: "Lonavala Eco Resort",
    location: "Lonavala, Maharashtra",
    capacity: "6.8 kW Battery Storage Array",
    panels: "18 Waaree Solar Panels"
  }
];

export default function Hero({ onNavigate }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);

  // Auto-advance and progress bar animation
  useEffect(() => {
    const progressInterval = 100;
    const totalDuration = 10000; // 10 seconds gap
    const step = (progressInterval / totalDuration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
          return 0;
        }
        return prev + step;
      });
    }, progressInterval);

    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setProgress(0);
  };

  const activeSlide = slides[currentSlide];

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-gradient-to-b from-white to-slate-100 flex items-center pt-24 overflow-hidden"
    >
      {/* Decorative Background Elements */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-solar/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Content Column */}
          <div className="lg:col-span-7 space-y-8 text-left relative">
            {/* Elegant Slow-Moving Technical Solar Grid / Panel Frame Background */}
            <motion.div
              className="absolute -top-20 -left-20 w-80 h-80 pointer-events-none select-none text-solar/10 z-0 hidden sm:block"
              animate={{ rotate: 360, y: [0, -10, 0] }}
              transition={{ 
                rotate: { repeat: Infinity, duration: 80, ease: "linear" },
                y: { repeat: Infinity, duration: 8, ease: "easeInOut" }
              }}
            >
              <svg viewBox="0 0 200 200" className="w-full h-full fill-none stroke-current" strokeWidth="1">
                {/* Outer Aluminum Frame */}
                <rect x="20" y="20" width="160" height="160" rx="6" className="stroke-solar/20" strokeWidth="2.5" />
                <rect x="23" y="23" width="154" height="154" rx="4" className="stroke-solar/10" strokeWidth="1" />
                
                {/* Internal Structural Grid Dividers */}
                {/* Vertical frame dividers */}
                <line x1="66" y1="20" x2="66" y2="180" className="stroke-solar/15" strokeWidth="1" />
                <line x1="100" y1="20" x2="100" y2="180" className="stroke-solar/25" strokeWidth="1.5" />
                <line x1="134" y1="20" x2="134" y2="180" className="stroke-solar/15" strokeWidth="1" />
                
                {/* Horizontal frame dividers */}
                <line x1="20" y1="66" x2="180" y2="66" className="stroke-solar/15" strokeWidth="1" />
                <line x1="20" y1="100" x2="180" y2="100" className="stroke-solar/25" strokeWidth="1.5" />
                <line x1="20" y1="134" x2="180" y2="134" className="stroke-solar/15" strokeWidth="1" />

                {/* Monocrystalline Silicon Cells Grid (4x4) */}
                {Array.from({ length: 4 }).map((_, row) => 
                  Array.from({ length: 4 }).map((_, col) => {
                    // Cell bounding box coordinates
                    const cellSize = 28;
                    const cellGap = 6;
                    const cx = 26 + col * (cellSize + cellGap);
                    const cy = 26 + row * (cellSize + cellGap);
                    const chamfer = 4; // Cropped corners size

                    // Path for monocrystalline cell with chamfered/cropped corners
                    const cellPath = `
                      M ${cx + chamfer} ${cy}
                      L ${cx + cellSize - chamfer} ${cy}
                      L ${cx + cellSize} ${cy + chamfer}
                      L ${cx + cellSize} ${cy + cellSize - chamfer}
                      L ${cx + cellSize - chamfer} ${cy + cellSize}
                      L ${cx + chamfer} ${cy + cellSize}
                      L ${cx} ${cy + cellSize - chamfer}
                      L ${cx} ${cy + chamfer}
                      Z
                    `.trim().replace(/\s+/g, ' ');

                    return (
                      <g key={`cell-${row}-${col}`}>
                        {/* Cell Background and Border */}
                        <path 
                          d={cellPath} 
                          className="fill-solar/5 stroke-solar/20" 
                          strokeWidth="1" 
                        />
                        
                        {/* Fine Silicon Texture Lines / Gridlines within each cell */}
                        {Array.from({ length: 5 }).map((_, gridIdx) => {
                          const lx = cx + 4 + gridIdx * 5;
                          return (
                            <line
                              key={`line-${gridIdx}`}
                              x1={lx}
                              y1={cy + 1}
                              x2={lx}
                              y2={cy + cellSize - 1}
                              className="stroke-solar/10"
                              strokeWidth="0.5"
                            />
                          );
                        })}

                        {/* Two main conductive silver busbars running vertically through the cell */}
                        <line x1={cx + 9} y1={cy} x2={cx + 9} y2={cy + cellSize} className="stroke-white/30" strokeWidth="0.75" />
                        <line x1={cx + 19} y1={cy} x2={cx + 19} y2={cy + cellSize} className="stroke-white/30" strokeWidth="0.75" />
                      </g>
                    );
                  })
                )}

                {/* Technical Overlay Dots / Pulsing energy flows along busbars */}
                <circle cx="66" cy="100" r="3" className="fill-solar/40 animate-pulse" />
                <circle cx="134" cy="100" r="3" className="fill-solar/40 animate-pulse" />
                <circle cx="100" cy="66" r="3.5" className="fill-blue-400/40 animate-ping" />
                <circle cx="100" cy="66" r="3.5" className="fill-blue-400/40" />
                <circle cx="100" cy="134" r="3.5" className="fill-blue-400/40" />
                
                {/* Micro electrical connector paths */}
                <path d="M 100 20 L 100 10" className="stroke-solar/20" strokeWidth="1" strokeDasharray="2 2" />
                <circle cx="100" cy="10" r="2" className="fill-solar" />
              </svg>
            </motion.div>

            {/* Content list */}
            <div className="relative z-10 space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center space-x-2 bg-solar/10 border border-solar/20 px-3 py-1.5 rounded-full text-xs font-semibold text-solar-dark">
                <Sparkles className="h-4 w-4 text-solar animate-pulse" />
                <span>Renewable Energy Reimagined for Your Space</span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 tracking-tight leading-none font-display">
                Power Your Home with <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-solar via-blue-500 to-indigo-600">
                  Precision Solar Craft
                </span>
              </h1>

              {/* Subheadline */}
              <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
                We design, engineer, and install highly-efficient smart solar systems. 
                PVCraft Solution delivers local expertise, clean engineering, and maximum 
                financial savings for your residential or commercial property.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  id="hero-primary-cta"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center bg-solar hover:bg-solar-dark text-white font-bold px-6 py-3.5 rounded-xl text-base transition-all duration-200 shadow-xl shadow-solar/20 hover:shadow-solar/35 cursor-pointer group"
                >
                  Get a Free Quote
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  id="hero-secondary-cta"
                  onClick={() => onNavigate('calculator')}
                  className="inline-flex items-center justify-center bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-semibold px-6 py-3.5 rounded-xl text-base transition-all duration-200 cursor-pointer shadow-sm"
                >
                  Estimate Savings
                </button>
              </div>

              {/* Trust Signals */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200">
                <div className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">25 Yr</span>
                  <span className="text-xs text-slate-500">Performance Warranty</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">100%</span>
                  <span className="text-xs text-slate-500">Certified Installers</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">₹0</span>
                  <span className="text-xs text-slate-500">Down Financing Available</span>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Column */}
          <div className="lg:col-span-5 relative">
            {/* Ambient Backlight */}
            <div className="absolute inset-0 bg-gradient-to-tr from-solar/15 to-indigo-500/10 rounded-3xl blur-2xl" />
            
            {/* Hero Card/Graphics */}
            <div className="relative glass-card rounded-3xl p-6 sm:p-8 shadow-2xl">
              {/* Rotating Slideshow container */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-950 border border-slate-800 flex flex-col justify-between group">
                {/* Images with transition */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, scale: 1.05, rotate: -1.5 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.95, rotate: 1.5 }}
                    transition={{ duration: 0.65, ease: "easeInOut" }}
                    className="absolute inset-0 w-full h-full origin-center"
                  >
                    <img
                      src={activeSlide.url}
                      alt={activeSlide.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-80"
                    />
                    {/* Shadow overlays for readibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/75" />
                  </motion.div>
                </AnimatePresence>

                {/* Progress bar */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-800/80 z-20 overflow-hidden">
                  <div 
                    className="h-full bg-solar transition-all ease-linear"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                {/* Top Badge & Navigation arrows */}
                <div className="relative z-10 flex justify-between items-center p-4">
                  <span className="bg-solar text-white font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded shadow-md shadow-solar/10 flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping shrink-0" />
                    <span>Live Showcase</span>
                  </span>
                  
                  {/* Manual Controllers */}
                  <div className="flex space-x-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={handlePrev}
                      className="p-1.5 rounded-lg bg-slate-950/60 border border-slate-800/80 text-white hover:bg-slate-900 hover:text-solar cursor-pointer transition-colors"
                      title="Previous Project"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={handleNext}
                      className="p-1.5 rounded-lg bg-slate-950/60 border border-slate-800/80 text-white hover:bg-slate-900 hover:text-solar cursor-pointer transition-colors"
                      title="Next Project"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Info Overlay */}
                <div className="relative z-10 p-4 space-y-1.5">
                  <div className="flex items-center space-x-1.5 text-[11px] text-solar-light font-mono font-bold">
                    <MapPin className="h-3 w-3 text-solar" />
                    <span>{activeSlide.location}</span>
                  </div>
                  <div>
                    <h3 className="text-white font-display font-black text-lg leading-tight drop-shadow-md">
                      {activeSlide.title}
                    </h3>
                    <p className="text-xs text-slate-300 font-semibold flex items-center space-x-2">
                      <span>{activeSlide.capacity}</span>
                      <span className="text-slate-500">•</span>
                      <span className="text-slate-400 font-normal">{activeSlide.panels}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Stats Card Overlay (Absolute overlay in desktop, stacked on mobile) */}
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between p-4 glass-card rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-solar/15 rounded-lg text-solar">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-550">System Security</p>
                      <p className="text-sm font-semibold text-slate-900">Tier-1 Equipment Only</p>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-solar">SECURE</span>
                </div>

                <div className="flex items-center justify-between p-4 glass-card rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-solar/15 rounded-lg text-solar">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-550">Industry Recognition</p>
                      <p className="text-sm font-semibold text-slate-900">MNRE Certified Engineers</p>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-solar">CERTIFIED</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
