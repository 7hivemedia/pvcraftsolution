import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How do I know if my roof is suitable for solar panels?",
      a: "Ideally, your roof should have clear, unobstructed sun exposure (especially facing South or West) and be in sound structural condition. During our free LIDAR remote shading assessment, our engineering team maps out satellite shading, roof slope angles, and structural integrity to guarantee viability."
    },
    {
      q: "What is net metering and how does it lower my bills?",
      a: "Net metering is an agreement with your state electricity distribution company (DISCOM) like BSES, Tata Power, BESCOM, MSEDCL, etc. When your solar panels produce excess electricity during peak sunny hours, it flows back into the grid. Your digital bidirectional net-meter records this export and credits your monthly power bill accordingly."
    },
    {
      q: "How does the PM-Surya Ghar Govt subsidy work, and how do I apply?",
      a: "Under the PM-Surya Ghar: Muft Bijli Yojana scheme, residential systems qualify for direct bank transfer subsidies (₹30,000 for 1 kW, ₹60,000 for 2 kW, and a maximum of ₹78,000 for 3 kW and above). As an MNRE-approved solar solution partner, PVCraft Solution handles the entire end-to-end paperwork, DISCOM portal application, inspections, and direct bank disbursement validation for you."
    },
    {
      q: "Do I need a battery storage system like Tesla Powerwall?",
      a: "While solar-only systems significantly slash your utility bills, they are required by utility safety laws to shut down during power outages. Adding a smart battery storage system ensures complete power independence, automatically switching on during grid failures to keep critical lights, fridges, and medical devices powered."
    },
    {
      q: "What kind of warranty comes with my solar installation?",
      a: "We offer some of the strongest warranties in the industry: a 25-year manufacturer hardware warranty on panels and inverters, a 25-year linear performance warranty guaranteeing sustained output, and a dedicated 10-year workmanship warranty from PVCraft Solution covering roof penetrations and installations."
    }
  ];

  const handleToggle = (idx: number) => {
    setActiveIndex(activeIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 bg-white text-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block font-mono">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600">
            Everything you need to know about transitioning your home or business to clean, independent solar electricity.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpened = activeIndex === idx;
            return (
              <div 
                key={idx}
                className={`border rounded-2xl transition-all duration-200 overflow-hidden ${
                  isOpened 
                    ? 'border-solar bg-slate-50/50 shadow-sm' 
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                {/* Trigger Button */}
                <button
                  type="button"
                  onClick={() => handleToggle(idx)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left font-semibold text-slate-900 transition-colors focus:outline-none cursor-pointer group"
                >
                  <span className="font-display text-base group-hover:text-solar-dark transition-colors flex items-start space-x-3">
                    <HelpCircle className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown 
                    className={`h-5 w-5 text-slate-500 shrink-0 transition-transform duration-300 ${
                      isOpened ? 'transform rotate-180 text-solar' : ''
                    }`} 
                  />
                </button>

                {/* Answer block */}
                <div 
                  className={`transition-all duration-300 overflow-hidden ${
                    isOpened ? 'max-h-[300px]' : 'max-h-0'
                  }`}
                >
                  <div className="px-6 pb-6 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-white">
                    {faq.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Extra contact trigger */}
        <div className="mt-12 text-center text-sm text-slate-500">
          Have a unique scenario or custom roof layout?{' '}
          <a href="#contact" className="text-solar-dark font-semibold hover:underline">
            Ask our lead design engineer directly →
          </a>
        </div>

      </div>
    </section>
  );
}
