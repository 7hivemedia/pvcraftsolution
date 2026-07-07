import React from 'react';
import { Star, Quote, ShieldCheck } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: "Rohan Sharma",
      role: "Homeowner in Gurugram, Haryana",
      quote: "PVCraft is exceptional. The remote shading audit was exact, and the installation took only one day. My electricity bill went from ₹15,400 to under ₹1,100 from the first month itself! The real-time tracking is super convenient.",
      stars: 5,
      savings: "₹1.72 Lakhs / year savings",
      systemSize: "8.4 kW System + Battery"
    },
    {
      name: "Karan Malhotra",
      role: "Director, Malhotra Electronics, Noida",
      quote: "We wanted to solarize our electronics manufacturing unit. PVCraft managed the entire DISCOM application and PM-Surya Ghar commercial compliance. Our payback period is under 4 years! Exemplary customer service.",
      stars: 5,
      savings: "₹9.5 Lakhs / year savings",
      systemSize: "45.2 kW Commercial Array"
    },
    {
      name: "Ananya Iyer",
      role: "Homeowner in Bengaluru, Karnataka",
      quote: "Superb attention to detail. No annoying sales calls or high-pressure tactics. Just direct engineering layouts, clear government subsidy calculations, and fixed cost commitments. The crew cleaned up perfectly afterward.",
      stars: 5,
      savings: "₹1.25 Lakhs / year savings",
      systemSize: "6.2 kW System"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-slate-100 text-slate-800 relative overflow-hidden">
      {/* Backlight */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <span className="text-xs font-bold text-solar uppercase tracking-widest font-mono">
            Social Proof
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-slate-950">
            Trusted by Homeowners and Local Businesses
          </h2>
          <p className="text-slate-600">
            Read stories from real clients who partnered with PVCraft Solution to make the smart shift to clean, autonomous power.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div 
              key={idx}
              className="glass-card glass-card-hover p-8 rounded-2xl flex flex-col justify-between relative group shadow-xl"
            >
              {/* Quote Quote Decoration */}
              <div className="absolute top-6 right-6 text-slate-200 group-hover:text-solar/10 transition-colors">
                <Quote className="h-10 w-10 fill-current" />
              </div>

              <div className="space-y-6">
                {/* Stars */}
                <div className="flex items-center space-x-1">
                  {Array.from({ length: rev.stars }).map((_, sIdx) => (
                    <Star key={sIdx} className="h-4 w-4 text-solar fill-solar" />
                  ))}
                </div>

                {/* Quote Content */}
                <p className="text-sm text-slate-650 leading-relaxed italic relative z-10">
                  "{rev.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-8 pt-6 border-t border-slate-200 space-y-4">
                <div>
                  <h4 className="font-bold text-slate-950 font-display text-base">{rev.name}</h4>
                  <p className="text-xs text-slate-550">{rev.role}</p>
                </div>

                {/* Stats badge */}
                <div className="flex items-center justify-between text-[11px] font-mono bg-solar/5 px-3 py-2 rounded-lg border border-solar/10 backdrop-blur-sm">
                  <span className="text-emerald-600 font-bold">{rev.savings}</span>
                  <span className="text-slate-550">{rev.systemSize}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google Ratings Trust bar */}
        <div className="mt-16 pt-8 border-t border-slate-200 flex flex-wrap items-center justify-center gap-8 text-sm text-slate-500">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-slate-900 font-display text-lg">Google</span>
            <div className="flex items-center space-x-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 text-solar fill-solar" />
              ))}
            </div>
            <span className="font-medium text-slate-900">4.9/5 Rating</span>
          </div>
          <span className="hidden sm:inline text-slate-300">|</span>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="h-5 w-5 text-solar" />
            <span className="font-medium text-slate-900">Fully Bonded, Insured, & Licensed</span>
          </div>
        </div>

      </div>
    </section>
  );
}
