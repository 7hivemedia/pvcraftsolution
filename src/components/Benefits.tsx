import React from 'react';
import { Leaf, Coins, Zap, ShieldAlert } from 'lucide-react';

export default function Benefits() {
  const benefitCards = [
    {
      icon: <Coins className="h-6 w-6 text-solar" />,
      title: "Substantial Utility Savings",
      description: "Solar installations immediately lock in low energy rates and guard against utility company inflation. Most of our clients slash their monthly bills by up to 70% from day one.",
      stat: "70% Average Savings"
    },
    {
      icon: <Zap className="h-6 w-6 text-solar" />,
      title: "Total Energy Independence",
      description: "Produce your own reliable, self-sustaining electricity. Combine solar arrays with home batteries to keep the lights, appliances, and critical electronics running during grid blackouts.",
      stat: "24/7 Power Security"
    },
    {
      icon: <Leaf className="h-6 w-6 text-solar" />,
      title: "Zero-Emission Sustainability",
      description: "Significantly reduce your family or business carbon footprint. Clean solar power eliminates reliance on polluting fossil fuels, helping protect water and air quality.",
      stat: "100% Clean Source"
    }
  ];

  return (
    <section id="benefits" className="py-24 bg-slate-50 text-slate-800 relative overflow-hidden">
      {/* Subtle details */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <div className="inline-flex items-center space-x-2 bg-solar/10 border border-solar/20 px-3 py-1 rounded-full text-xs font-bold text-solar-dark uppercase tracking-widest font-mono">
            <span className="h-2 w-2 bg-solar rounded-full animate-pulse" />
            <span>Smart Energy Independence</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-display text-slate-950">
            Why Transition to Solar Power Now?
          </h2>
          <p className="text-slate-600">
            A solar setup is no longer just an environmental choice—it is a wise financial asset. 
            Lock in energy autonomy and shield your property from volatile utility grid spikes.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefitCards.map((card, idx) => (
            <div
              key={idx}
              className="glass-card glass-card-hover p-8 rounded-2xl flex flex-col justify-between group shadow-lg"
            >
              <div className="space-y-6">
                {/* Icon container */}
                <div className="p-3 bg-white border border-slate-200 shadow-sm rounded-xl w-fit group-hover:scale-110 transition-transform duration-300">
                  {card.icon}
                </div>
                
                {/* Texts */}
                <div className="space-y-3">
                  <h3 className="text-xl font-bold font-display text-slate-950">{card.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{card.description}</p>
                </div>
              </div>

              {/* Statistic Label */}
              <div className="mt-8 pt-4 border-t border-slate-200 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-mono">PERFORMANCE</span>
                <span className="text-sm font-bold font-display text-solar">{card.stat}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Trust Highlight */}
        <div className="mt-16 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-solar/10 rounded-full text-solar shrink-0">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold font-display text-slate-900">Utility rates are rising fast.</h4>
              <p className="text-sm text-slate-600">Traditional grid costs are climbing annually. Offset them immediately with home generation.</p>
            </div>
          </div>
          <button 
            onClick={() => {
              const el = document.getElementById('calculator');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-solar text-white font-bold px-5 py-3 rounded-xl text-sm transition-all hover:bg-solar-dark whitespace-nowrap shrink-0 cursor-pointer shadow-md shadow-solar/10"
          >
            Calculate Your ROI
          </button>
        </div>

      </div>
    </section>
  );
}
