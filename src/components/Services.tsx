import React from 'react';
import { Home, Building2, BatteryCharging, Wrench, FileText, Check } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Home className="h-6 w-6 text-solar" />,
      title: "Residential Solar",
      description: "Tailor-made rooftop solar system designs engineered to perfectly match your home's layout, power demands, and budget requirements.",
      features: ["Custom CAD layout design", "Tier-1 high efficiency panels", "State DISCOM net-metering approvals"]
    },
    {
      icon: <Building2 className="h-6 w-6 text-solar" />,
      title: "Commercial Solar Solutions",
      description: "Large-scale solar engineering and integration for business properties, reducing operational overheads and satisfying carbon goals.",
      features: ["ROI model projections", "Commercial accelerated depreciation", "Minimal-disruption install"]
    },
    {
      icon: <BatteryCharging className="h-6 w-6 text-solar" />,
      title: "Smart Battery Storage",
      description: "Ensure round-the-clock power and complete outage immunity with industry-leading batteries (e.g., Tesla Powerwall, Enphase).",
      features: ["Automatic backup dispatch", "Time-of-Use smart discharge", "App monitoring panel"]
    },
    {
      icon: <Wrench className="h-6 w-6 text-solar" />,
      title: "System Maintenance & Upgrades",
      description: "Protect your long-term investment. Performance testing, professional cleaning, panel replacements, and system tune-ups.",
      features: ["Thermal-imaging diagnostics", "Efficiency verification", "Warranty-backed support"]
    },
    {
      icon: <FileText className="h-6 w-6 text-solar" />,
      title: "Consultation & Permissioning",
      description: "We handle the entire process. Detailed energy audits, professional structural reviews, city permits, and local utility signoffs.",
      features: ["PM-Surya Ghar subsidy handling", "RWA & Local DISCOM permissions", "No-obligation site assessment"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50 text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl space-y-4">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block font-mono">
              Expertise & Solutions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-display">
              Engineered Solar Solutions For Every Need
            </h2>
            <p className="text-slate-600 leading-relaxed">
              At PVCraft Solution, we construct resilient, maximum-efficiency energy installations. 
              Our team carries certified expert engineering from design directly through permitting and startup.
            </p>
          </div>
          <div className="lg:shrink-0">
            <a 
              href="#contact"
              className="inline-flex items-center justify-center bg-slate-900 hover:bg-slate-800 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-all"
            >
              Request Custom Solution
            </a>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc, idx) => (
            <div 
              key={idx}
              className="bg-white border border-slate-200/60 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:border-solar/40"
            >
              <div className="space-y-6">
                {/* Icon block */}
                <div className="p-3.5 bg-slate-100 rounded-xl w-fit text-slate-900 group-hover:bg-slate-900 group-hover:text-solar transition-colors duration-300">
                  {svc.icon}
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-slate-900 font-display">{svc.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{svc.description}</p>
                </div>
              </div>

              {/* Bullet points */}
              <div className="mt-8 pt-6 border-t border-slate-100 space-y-2.5">
                {svc.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-start space-x-2 text-xs text-slate-600">
                    <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Special CTA Card */}
          <div className="bg-gradient-to-br from-solar-dark to-solar text-white border border-solar/20 rounded-2xl p-8 flex flex-col justify-between relative overflow-hidden shadow-xl lg:col-span-1">
            <div className="absolute -right-1/4 -bottom-1/4 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="space-y-4 relative z-10">
              <span className="text-[10px] uppercase font-mono tracking-widest text-white font-bold bg-white/25 px-2 py-0.5 rounded">
                Special Offer
              </span>
              <h3 className="text-2xl font-bold font-display text-white">
                Not sure about your roof eligibility?
              </h3>
              <p className="text-sm text-blue-100 leading-relaxed">
                We perform premium remote LIDAR analysis of your property for solar shading and orientation completely free.
              </p>
            </div>

            <div className="mt-8 relative z-10">
              <a
                href="#contact"
                className="w-full text-center block bg-white hover:bg-slate-50 text-solar-dark font-bold px-4 py-3 rounded-xl text-xs uppercase tracking-wider transition-all shadow-md shadow-slate-900/10"
              >
                Claim Free Remote Audit
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
