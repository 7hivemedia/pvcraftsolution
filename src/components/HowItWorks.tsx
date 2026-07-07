import React from 'react';
import { Phone, Layers, Zap, Activity, ChevronRight } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      icon: <Phone className="h-5 w-5 text-solar" />,
      title: "Free Virtual Consultation",
      description: "We review your recent power bills, model your property using LIDAR software, and schedule a quick call to map out goals."
    },
    {
      num: "02",
      icon: <Layers className="h-5 w-5 text-solar" />,
      title: "Smarter System Design",
      description: "Our certified engineers design custom electrical arrays to optimize solar shade-offset ratios, yielding the highest possible returns."
    },
    {
      num: "03",
      icon: <Zap className="h-5 w-5 text-solar" />,
      title: "Precision Installation",
      description: "Our local certified craftsmen mount your system and configure grid interconnections in as little as 1 to 2 days."
    },
    {
      num: "04",
      icon: <Activity className="h-5 w-5 text-solar" />,
      title: "Lifetime Production Monitoring",
      description: "We connect your phone to live reporting databases. View real-time electricity production and grid battery charge states instantly."
    }
  ];

  return (
    <section id="process" className="py-24 bg-white text-slate-800 relative overflow-hidden">
      {/* Decorative details */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-solar/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <span className="text-xs font-bold text-solar uppercase tracking-widest font-mono">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-slate-950">
            The Journey to Clean Independence
          </h2>
          <p className="text-slate-600">
            Transitioning to solar power should be simple and risk-free. 
            We handle the engineering, permitting, and compliance, keeping you informed at every turn.
          </p>
        </div>

        {/* Steps Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          
          {/* Connector Line (hidden on mobile) */}
          <div className="hidden md:block absolute top-1/4 left-12 right-12 h-[2px] bg-gradient-to-r from-solar/40 via-blue-500/20 to-solar/40 -z-10" />

          {steps.map((step, idx) => (
            <div 
              key={idx}
              className="relative flex flex-col items-start bg-slate-50 border border-slate-200 p-6 rounded-2xl hover:bg-white hover:shadow-xl hover:border-solar/30 transition-all duration-350 group"
            >
              {/* Badge/Num and Icon header */}
              <div className="flex items-center justify-between w-full mb-6">
                <span className="text-xs font-mono font-bold text-slate-400 tracking-wider">
                  STEP {step.num}
                </span>
                <div className="p-2.5 bg-white border border-slate-200 rounded-xl text-solar group-hover:scale-110 transition-transform shadow-sm">
                  {step.icon}
                </div>
              </div>

              {/* Title & Desc */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-slate-900 font-display leading-tight">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Connector Chevron indicator */}
              {idx < steps.length - 1 && (
                <div className="hidden md:flex absolute top-1/2 -right-4 translate-y-1/2 p-1 bg-white border border-slate-200 rounded-full text-slate-400 z-20 shadow-sm">
                  <ChevronRight className="h-4 w-4" />
                </div>
              )}
            </div>
          ))}

        </div>

        {/* Dynamic Tip banner */}
        <div className="mt-16 text-center text-xs text-slate-500 max-w-lg mx-auto bg-slate-50 py-3 px-6 rounded-full border border-slate-200 shadow-sm">
          💡 <span className="text-slate-700 font-semibold">Average Timeline:</span> Initial engineering approval to final commissioning and subsidy validation typically takes 3 to 5 weeks.
        </div>

      </div>
    </section>
  );
}
