import React from 'react';
import { Award, ShieldCheck, MapPin, UserCheck, Check } from 'lucide-react';

export default function WhyChooseUs() {
  const highlights = [
    {
      icon: <Award className="h-6 w-6 text-solar" />,
      title: "Gold-Standard Certifications",
      description: "Our installation engineers and supervisors carry master electrical degrees, operating under strict MNRE guidelines and state DISCOM standards."
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-solar" />,
      title: "25-Year Linear Output Guarantee",
      description: "We work exclusively with ALMM approved Tier-1 manufacturers, guaranteeing your solar modules retain at least 92% performance over 25 years."
    },
    {
      icon: <MapPin className="h-6 w-6 text-solar" />,
      title: "True Localized Competency",
      description: "We live and work locally. We understand local DISCOM net-metering structures, RWA guidelines, and state subsidy approvals."
    },
    {
      icon: <UserCheck className="h-6 w-6 text-solar" />,
      title: "Transparent & Accountable",
      description: "No aggressive sales pitches or hidden charges. We provide direct remote LIDAR audits, fixed contracts, and transparent ROI projection spreadsheets."
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-white text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Block - Big Title and Core message */}
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block font-mono">
                The PVCraft Difference
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
                Trustworthy Solar Engineering Built to Endure
              </h2>
              <p className="text-slate-600 leading-relaxed">
                We started PVCraft Solution because we saw too many homeowners getting overpriced, underperforming solar installations. 
                Our mission is to bring honest pricing, premium hardware, and master-craftsmanship back to renewable energy.
              </p>
            </div>

            {/* Check list */}
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="p-1 bg-emerald-50 text-emerald-600 rounded-full mt-0.5 shrink-0">
                  <Check className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Zero Hidden Costs or Surcharges</h4>
                  <p className="text-sm text-slate-500">The price quote we agree on is exactly what you pay. No exceptions.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-1 bg-emerald-50 text-emerald-600 rounded-full mt-0.5 shrink-0">
                  <Check className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">High-Durability Weather Defense</h4>
                  <p className="text-sm text-slate-500">Mounting systems designed to IS-875 structural standards to withstand up to 180 km/h wind speeds and heavy monsoons.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-1 bg-emerald-50 text-emerald-600 rounded-full mt-0.5 shrink-0">
                  <Check className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Local Utility Coordination</h4>
                  <p className="text-sm text-slate-500">We manage the full connection process and hook up smart billing metrics with your grid provider.</p>
                </div>
              </div>
            </div>

            {/* Quick stats box */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200/60 grid grid-cols-2 gap-4">
              <div>
                <p className="text-3xl font-extrabold text-slate-900 font-display">4.9/5</p>
                <p className="text-xs text-slate-500 font-mono">CLIENT SATISFACTION</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-slate-900 font-display">100%</p>
                <p className="text-xs text-slate-500 font-mono">ON-SCHEDULE INSTALLS</p>
              </div>
            </div>
          </div>

          {/* Right Block - Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div 
                key={idx}
                className="bg-slate-50 border border-slate-100 p-6 rounded-2xl space-y-4 hover:shadow-lg hover:border-slate-200 transition-all duration-300"
              >
                <div className="p-2.5 bg-white rounded-xl shadow-sm w-fit border border-slate-200/40">
                  {item.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold text-slate-900 font-display leading-tight">{item.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
