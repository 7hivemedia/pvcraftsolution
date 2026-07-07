import React, { useState } from 'react';
import { Sparkles, MapPin, CheckCircle2 } from 'lucide-react';

export default function Gallery() {
  const [filter, setFilter] = useState<'all' | 'res' | 'comm' | 'bat'>('all');

  const categories = [
    { label: 'All Projects', value: 'all' },
    { label: 'Residential', value: 'res' },
    { label: 'Commercial', value: 'comm' },
    { label: 'Battery Storage', value: 'bat' }
  ] as const;

  const projects = [
    {
      id: 1,
      title: "The Oberoi Villa",
      location: "Gurugram, Haryana",
      capacity: "12.4 kW DC",
      type: "res",
      imageUrl: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=800&q=80",
      alt: "Modern custom home featuring premium black-on-black solar panel array",
      panels: "32 Tata Power Modules",
      savings: "94% offset"
    },
    {
      id: 2,
      title: "Mehrauli Retail Square",
      location: "New Delhi, NCR",
      capacity: "85.6 kW DC",
      type: "comm",
      imageUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80",
      alt: "Large scale commercial flat-roof solar panels on ballasted racking mounts",
      panels: "210 Adani Solar Modules",
      savings: "₹9.2 Lakhs/yr saved"
    },
    {
      id: 3,
      title: "Lonavala Eco Resort",
      location: "Lonavala, Maharashtra",
      capacity: "6.8 kW + 30kWh Battery",
      type: "bat",
      imageUrl: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80",
      alt: "Offgrid high-density cabin with solar panel array and lithium battery cabinet",
      panels: "18 Waaree Solar Panels",
      savings: "100% Autonomous"
    },
    {
      id: 4,
      title: "The Koramangala Smart Residency",
      location: "Bengaluru, Karnataka",
      capacity: "9.2 kW + Battery Storage",
      type: "res",
      imageUrl: "https://images.unsplash.com/photo-1620038614049-db07f2027b52?auto=format&fit=crop&w=800&q=80",
      alt: "Symmetrical solar array on modern composite slate roof",
      panels: "24 Loom Solar Modules",
      savings: "89% offset"
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.type === filter);

  return (
    <section id="gallery" className="py-24 bg-slate-50 text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest font-mono">
            Our Work Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-display">
            Craftsmanship in Action
          </h2>
          <p className="text-slate-600">
            Explore recent installations engineered by PVCraft Solution. Each system is calibrated for optimal output, architectural styling, and wind durability.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setFilter(cat.value)}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                filter === cat.value
                  ? 'bg-slate-900 text-solar shadow-md shadow-slate-900/10'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((proj) => (
            <div 
              key={proj.id}
              className="bg-white border border-slate-200/60 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              {/* Photo Area */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-950 shrink-0">
                <img
                  src={proj.imageUrl}
                  alt={proj.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                />
                
                {/* Location Badge Overlay */}
                <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-lg flex items-center space-x-1">
                  <MapPin className="h-3.5 w-3.5 text-solar" />
                  <span>{proj.location}</span>
                </div>

                {/* Capacity badge */}
                <div className="absolute bottom-4 right-4 bg-solar text-slate-950 text-xs font-bold px-3 py-1.5 rounded-lg">
                  {proj.capacity}
                </div>
              </div>

              {/* Text / Info Panel */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-900 font-display group-hover:text-solar-dark transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {proj.alt}
                  </p>
                </div>

                {/* Project Specs Info Footer */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-xs">
                  <div>
                    <span className="text-slate-400 font-mono uppercase block text-[10px]">Hardware</span>
                    <span className="font-semibold text-slate-800">{proj.panels}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-mono uppercase block text-[10px]">Net Impact</span>
                    <span className="font-semibold text-emerald-600 flex items-center space-x-1">
                      <CheckCircle2 className="h-3.5 w-3.5 inline mr-1 fill-emerald-500/15" />
                      {proj.savings}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
