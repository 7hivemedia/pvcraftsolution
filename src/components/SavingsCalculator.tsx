import React, { useState, useMemo } from 'react';
import { ShieldCheck, Sun, HelpCircle, ArrowRight, MapPin, Sparkles, TrendingUp, Coins, ChevronRight } from 'lucide-react';

interface StateConfig {
  name: string;
  intensity: 'high' | 'average' | 'moderate';
  subsidyNotes: string;
  discoms: string[];
}

const statesConfig: Record<string, StateConfig> = {
  delhi: {
    name: "Delhi (NCR)",
    intensity: "average",
    subsidyNotes: "🎉 Delhi Solar Policy 2024 active! On top of PM-Surya Ghar, residential systems receive a GBI (Generation Based Incentive) of ₹3/unit for up to 3 kW and ₹2/unit for 3-10 kW, paid directly to your bank account.",
    discoms: [
      "BSES Rajdhani Power Ltd (BRPL)",
      "BSES Yamuna Power Ltd (BYPL)",
      "Tata Power Delhi Distribution Ltd (TPDDL)",
      "New Delhi Municipal Council (NDMC)"
    ]
  },
  haryana: {
    name: "Haryana",
    intensity: "average",
    subsidyNotes: "⚡ Smooth bidirectional net-meter sanctioning via DHBVN/UHBVN. Solar prosumers enjoy priority technical reviews and fast-tracked site testing within 14 business days.",
    discoms: [
      "Dakshin Haryana Bijli Vitran Nigam (DHBVN)",
      "Uttar Haryana Bijli Vitran Nigam (UHBVN)"
    ]
  },
  maharashtra: {
    name: "Maharashtra",
    intensity: "average",
    subsidyNotes: "🏢 MERC rules allow residential rooftop systems up to 100% of sanctioned load. Smart bidirectional meters are fast-tracked under recent regional DISCOM green mandates.",
    discoms: [
      "Maharashtra State Electricity Distribution Co. (MSEDCL)",
      "Adani Electricity Mumbai Limited (AEML)",
      "Tata Power Mumbai",
      "Brihanmumbai Electric Supply and Transport (BEST)"
    ]
  },
  karnataka: {
    name: "Karnataka",
    intensity: "average",
    subsidyNotes: "☀️ Highly lucrative BESCOM net-metering tariff guidelines. Get credit carry-forward cycles for excess energy injected back into the grid during peak daylight hours.",
    discoms: [
      "Bangalore Electricity Supply Company (BESCOM)",
      "Mangalore Electricity Supply Company (MESCOM)",
      "Chamundeshwari Electricity Supply Corporation (CESC)",
      "Hubli Electricity Supply Company (HESCOM)",
      "Gulbarga Electricity Supply Company (GESCOM)"
    ]
  },
  gujarat: {
    name: "Gujarat",
    intensity: "high",
    subsidyNotes: "👑 National Solar Champion! Enjoy peak sun-hours, state-of-the-art fully online single-window approval portal, and instant credit transfer systems upon final commissioning.",
    discoms: [
      "Dakshin Gujarat Vij Company Ltd (DGVCL)",
      "Uttar Gujarat Vij Company Ltd (UGVCL)",
      "Paschim Gujarat Vij Company Ltd (PGVCL)",
      "Madhya Gujarat Vij Company Ltd (MGVCL)",
      "Torrent Power Limited"
    ]
  },
  rajasthan: {
    name: "Rajasthan",
    intensity: "high",
    subsidyNotes: "🌵 Peak solar insolation zone in India. System performance is up to 15% higher than national averages, driving down your return-on-investment timeline to under 3.2 years.",
    discoms: [
      "Jaipur Vidyut Vitran Nigam Ltd (JVVNL)",
      "Ajmer Vidyut Vitran Nigam Ltd (AVVNL)",
      "Jodhpur Vidyut Vitran Nigam Ltd (JDVVNL)"
    ]
  },
  uttar_pradesh: {
    name: "Uttar Pradesh",
    intensity: "average",
    subsidyNotes: "🦁 Additional UP State Subsidy: The state government provides an extra ₹15,000/kW state-level solar incentive (capped at ₹30,000 max) on top of the PM-Surya Ghar Central subsidy!",
    discoms: [
      "Paschimanchal Vidyut Vitran Nigam (PVVNL)",
      "Purvanchal Vidyut Vitran Nigam (PuVVNL)",
      "Madhyanchal Vidyut Vitran Nigam (MVVNL)",
      "Dakshinanchal Vidyut Vitran Nigam (DVVNL)",
      "Noida Power Company Limited (NPCL)",
      "Kanpur Electricity Supply Company (KESCO)"
    ]
  },
  tamil_nadu: {
    name: "Tamil Nadu",
    intensity: "average",
    subsidyNotes: "🌴 TANGEDCO digital solar portal handles direct application. Residential net feed-in model is highly beneficial for high daytime energy consuming households.",
    discoms: [
      "Tamil Nadu Generation and Distribution Corporation (TANGEDCO)"
    ]
  },
  telangana: {
    name: "Telangana",
    intensity: "average",
    subsidyNotes: "🏢 Fast-tracked structural clearance and rapid net-meter validation for high-rise gated societies, apartment rooftops, and individual villas.",
    discoms: [
      "Southern Power Distribution Company of Telangana (TSSPDCL)",
      "Northern Power Distribution Company of Telangana (TSNPDCL)"
    ]
  },
  west_bengal: {
    name: "West Bengal",
    intensity: "moderate",
    subsidyNotes: "🌦️ Sub-tropical conditions. PVCraft deploys custom high-efficiency Monocrystalline PERC half-cut modules to ensure exceptional production even during low-light/monsoon periods.",
    discoms: [
      "West Bengal State Electricity Distribution Co. (WBSEDCL)",
      "CESC Limited"
    ]
  }
};

export default function SavingsCalculator() {
  const [monthlyBill, setMonthlyBill] = useState<number>(6500);
  const [selectedStateKey, setSelectedStateKey] = useState<string>('delhi');
  const [selectedDiscom, setSelectedDiscom] = useState<string>('');
  const [shading, setShading] = useState<'none' | 'partial' | 'heavy'>('none');
  const [activeTab, setActiveTab] = useState<'roi' | 'subsidy' | 'policy'>('roi');

  // Sync DISCOM list on state change
  const currentDiscoms = useMemo(() => {
    const list = statesConfig[selectedStateKey]?.discoms || [];
    setSelectedDiscom(list[0] || '');
    return list;
  }, [selectedStateKey]);

  // Interactive calculations
  const stats = useMemo(() => {
    const stateConfig = statesConfig[selectedStateKey];
    const region = stateConfig?.intensity || 'average';
    
    // Average tariff in India is around ₹8.5 per unit (kWh)
    const averageTariff = 8.5;
    const monthlyUnits = monthlyBill / averageTariff;
    
    // In India, 1 kW solar system produces ~120 units of electricity per month on average
    let baseSizingKw = monthlyUnits / 120;
    
    // Adjust by region factor
    const regionFactor = region === 'high' ? 0.85 : region === 'moderate' ? 1.25 : 1.0;
    // Adjust by shading factor
    const shadingFactor = shading === 'heavy' ? 1.35 : shading === 'partial' ? 1.15 : 1.0;

    // Minimum system size is 1kW, maximum residential normal cap is 20kW
    const systemSizeKw = Math.min(20, Math.max(1.0, Number((baseSizingKw * regionFactor * shadingFactor).toFixed(1))));
    
    // Sizing cost estimation: ~₹60,000 per kW in India
    const grossCost = Math.round(systemSizeKw * 60000);
    
    // PM-Surya Ghar: Muft Bijli Yojana Subsidy Structure
    // 1 kW: ₹30,000 | 2 kW: ₹60,000 | 3 kW and above: ₹78,000 flat subsidy for residential
    let governmentSubsidy = 0;
    if (systemSizeKw >= 3) {
      governmentSubsidy = 78000;
    } else if (systemSizeKw >= 2) {
      governmentSubsidy = 60000;
    } else if (systemSizeKw >= 1) {
      governmentSubsidy = 30000;
    } else {
      governmentSubsidy = Math.round(systemSizeKw * 30000);
    }

    // Uttar Pradesh extra state subsidy if applicable
    let extraStateSubsidy = 0;
    if (selectedStateKey === 'uttar_pradesh') {
      if (systemSizeKw >= 2) {
        extraStateSubsidy = 30000; // max cap
      } else {
        extraStateSubsidy = Math.round(systemSizeKw * 15000);
      }
    }
    
    const totalSubsidy = governmentSubsidy + extraStateSubsidy;
    const netCost = Math.max(12000, grossCost - totalSubsidy);

    // Monthly solar generation value covers ~90% of electricity bill under net metering
    const annualBillBefore = monthlyBill * 12;
    const offsetRatio = shading === 'heavy' ? 0.65 : shading === 'partial' ? 0.82 : 0.94;
    const annualSavings = Math.round(annualBillBefore * offsetRatio);
    
    // 25-Year Cumulative Savings (incorporates 5.2% average Indian utility rate inflation)
    let cumulative25Y = 0;
    let currentSavings = annualSavings;
    for (let i = 0; i < 25; i++) {
      cumulative25Y += currentSavings;
      currentSavings = Math.round(currentSavings * 1.052); // compounding inflation
    }

    // Break even payback period
    const paybackYears = Number((netCost / annualSavings).toFixed(1));

    // Generation estimation in units (kWh) per year
    // 1 kW produces approx 1440 units per year in ideal conditions
    const annualGenerationUnits = Math.round(systemSizeKw * 1440 * (shading === 'heavy' ? 0.72 : shading === 'partial' ? 0.88 : 1.0));

    return {
      systemSizeKw,
      grossCost,
      governmentSubsidy,
      extraStateSubsidy,
      totalSubsidy,
      netCost,
      annualSavings,
      cumulative25Y,
      paybackYears,
      annualGenerationUnits
    };
  }, [monthlyBill, selectedStateKey, shading]);

  const stateConfig = statesConfig[selectedStateKey];

  return (
    <section id="calculator" className="py-24 bg-slate-100 text-slate-800 relative overflow-hidden">
      {/* Dynamic Background Accents */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-solar/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 bg-solar/10 border border-solar/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-solar-dark uppercase tracking-widest font-mono">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Interactive ROI Simulator</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display text-slate-950">
            Solar Costs & Subsidy Calculator
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Configure your electricity usage, select your state and power company (DISCOM), and instantly calculate eligible central <strong className="text-solar-dark">PM-Surya Ghar</strong> benefits, final net pricing, and payback timelines.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT: Controls (5 Cols) */}
          <div className="lg:col-span-5 glass-panel p-6 sm:p-8 rounded-3xl flex flex-col justify-between shadow-2xl">
            <div className="space-y-6">
              <div className="flex items-center space-x-3 border-b border-slate-200 pb-4">
                <div className="p-2 bg-solar/10 rounded-lg text-solar">
                  <Sun className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold font-display text-base text-slate-900">Property & Utility Details</h3>
                  <p className="text-xs text-slate-500">Calibrated for Indian Grid Tariffs</p>
                </div>
              </div>

              {/* State Dropdown */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center space-x-1.5">
                  <MapPin className="h-3.5 w-3.5 text-solar" />
                  <span>Select Installation State</span>
                </label>
                <select
                  id="state-select"
                  value={selectedStateKey}
                  onChange={(e) => setSelectedStateKey(e.target.value)}
                  className="w-full glass-input rounded-xl px-4 py-3.5 text-sm text-slate-800 font-medium focus:outline-none focus:border-solar cursor-pointer transition-all hover:bg-slate-100/40"
                >
                  {Object.entries(statesConfig).map(([key, config]) => (
                    <option key={key} value={key} className="bg-white text-slate-900">
                      {config.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Conditional DISCOM Dropdown */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center space-x-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-solar" />
                  <span>Your Power Distribution Co. (DISCOM)</span>
                </label>
                <select
                  id="discom-select"
                  value={selectedDiscom}
                  onChange={(e) => setSelectedDiscom(e.target.value)}
                  className="w-full glass-input rounded-xl px-4 py-3.5 text-sm text-slate-800 font-medium focus:outline-none focus:border-solar cursor-pointer transition-all hover:bg-slate-100/40"
                >
                  {currentDiscoms.map((discomName) => (
                    <option key={discomName} value={discomName} className="bg-white text-slate-900">
                      {discomName}
                    </option>
                  ))}
                </select>
              </div>

              {/* Monthly Bill Slider */}
              <div className="space-y-4 pt-2">
                <div className="flex justify-between items-end text-sm">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600">Average Monthly Power Bill</label>
                  <span className="text-solar-dark font-extrabold font-mono text-xl">₹{monthlyBill.toLocaleString('en-IN')}</span>
                </div>
                <input
                  id="bill-range-slider"
                  type="range"
                  min="1000"
                  max="50000"
                  step="500"
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-solar"
                />
                <div className="flex justify-between text-[10px] text-slate-600 font-mono font-semibold">
                  <span>₹1,000 / mo</span>
                  <span>₹25,000 / mo</span>
                  <span>₹50,000 / mo</span>
                </div>
              </div>

              {/* Rooftop Shading */}
              <div className="space-y-3 pt-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Rooftop Shading Level</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['none', 'partial', 'heavy'] as const).map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setShading(level)}
                      className={`py-3 px-2 rounded-xl text-[10px] font-bold uppercase tracking-wider border transition-all cursor-pointer text-center ${
                        shading === level
                          ? 'bg-solar text-white border-solar shadow-lg shadow-solar/15'
                          : 'glass-card text-slate-600 border-solar/10 hover:border-solar/35'
                      }`}
                    >
                      {level === 'none' ? 'No Shade' : level === 'partial' ? 'Partial Shade' : 'Heavy Shade'}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Micro details */}
            <div className="mt-8 pt-4 border-t border-slate-200 text-[11px] text-slate-600 leading-relaxed space-y-1">
              <p>📍 System estimates base tariff at average rate of <strong>₹8.5 per unit</strong>. Sizing calculates required capacity based on state sun radiation coefficients.</p>
              <p>📍 Exact structural measurements will be verified using our satellite 3D shade simulation tool.</p>
            </div>

          </div>

          {/* RIGHT: Results Dashboard (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            
            {/* Top Quick Sizing Panel */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8 grid grid-cols-2 sm:grid-cols-4 gap-6 relative overflow-hidden shadow-xl">
              <div className="absolute top-0 right-0 w-40 h-40 bg-solar/5 rounded-full blur-[60px] pointer-events-none" />
              
              <div className="space-y-1 border-r border-slate-200 pr-2">
                <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-500 block">
                  Est. System Size
                </span>
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
                  {stats.systemSizeKw} <span className="text-xs text-solar">kW</span>
                </span>
                <p className="text-[11px] text-slate-600 font-medium">~{Math.round(stats.systemSizeKw * 1000 / 550)} Panels (550W)</p>
              </div>

              <div className="space-y-1 sm:border-r border-slate-200 sm:pr-2">
                <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-500 block">
                  Annual Generation
                </span>
                <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600 font-display">
                  {stats.annualGenerationUnits.toLocaleString('en-IN')} <span className="text-xs font-sans text-emerald-600">Units</span>
                </span>
                <p className="text-[11px] text-slate-600 font-medium">Clean kWh per Year</p>
              </div>

              <div className="space-y-1 border-r border-slate-200 pr-2">
                <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-500 block">
                  Payback Period
                </span>
                <span className="text-2xl sm:text-3xl font-extrabold text-amber-600 font-display">
                  {stats.paybackYears} <span className="text-xs font-sans text-amber-600">Years</span>
                </span>
                <p className="text-[11px] text-slate-600 font-medium">ROI on Net Outlay</p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-500 block">
                  Est. Annual Savings
                </span>
                <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600 font-display">
                  ₹{stats.annualSavings.toLocaleString('en-IN')}
                </span>
                <p className="text-[11px] text-slate-600 font-medium">~{shading === 'none' ? '94' : shading === 'partial' ? '82' : '65'}% bill reduction</p>
              </div>
            </div>

            {/* Tabbed Interactive Ledger & Policies */}
            <div className="glass-panel rounded-3xl overflow-hidden flex-1 flex flex-col justify-between shadow-xl">
              
              {/* Tab Selector Segmented Toggle */}
              <div className="p-1.5 m-2 bg-slate-100 border border-slate-200 rounded-2xl flex gap-1.5 shadow-inner">
                <button
                  onClick={() => setActiveTab('roi')}
                  className={`flex-1 py-3 px-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer select-none ${
                    activeTab === 'roi'
                      ? 'bg-solar text-white shadow-md shadow-solar/10 font-extrabold scale-[1.02]'
                      : 'text-slate-500 hover:text-slate-850 hover:bg-slate-50'
                  }`}
                >
                  <Coins className="h-4 w-4 shrink-0" />
                  <span className="truncate">Cost Ledger</span>
                </button>
                
                <button
                  onClick={() => setActiveTab('subsidy')}
                  className={`flex-1 py-3 px-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer select-none ${
                    activeTab === 'subsidy'
                      ? 'bg-solar text-white shadow-md shadow-solar/10 font-extrabold scale-[1.02]'
                      : 'text-slate-500 hover:text-slate-850 hover:bg-slate-50'
                  }`}
                >
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <span className="truncate">Subsidy Structure</span>
                </button>

                <button
                  onClick={() => setActiveTab('policy')}
                  className={`flex-1 py-3 px-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer select-none ${
                    activeTab === 'policy'
                      ? 'bg-solar text-white shadow-md shadow-solar/10 font-extrabold scale-[1.02]'
                      : 'text-slate-500 hover:text-slate-850 hover:bg-slate-50'
                  }`}
                >
                  <TrendingUp className="h-4 w-4 shrink-0" />
                  <span className="truncate">State Specifics</span>
                </button>
              </div>

              {/* Tab Content Panels */}
              <div className="p-6 sm:p-8 flex-1">
                {activeTab === 'roi' && (
                  <div className="space-y-5">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                      <span className="text-sm text-slate-600">Estimated Gross System Cost</span>
                      <span className="font-mono font-bold text-slate-800">₹{stats.grossCost.toLocaleString('en-IN')}</span>
                    </div>

                    <div className="flex items-center justify-between border-b border-slate-200 pb-3 text-emerald-600 font-medium">
                      <span className="text-sm">Govt Subsidies & Benefits</span>
                      <span className="font-mono font-bold">-₹{stats.totalSubsidy.toLocaleString('en-IN')}</span>
                    </div>

                    <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                      <div>
                        <span className="text-sm font-semibold text-slate-855 block">Your Final Net Outlay</span>
                        <span className="text-[10px] text-slate-500">Fully inclusive of panels, dual inverter, structures, & net-meter.</span>
                      </div>
                      <span className="font-mono text-xl font-black text-solar-dark">₹{stats.netCost.toLocaleString('en-IN')}</span>
                    </div>

                    <div className="bg-solar/5 rounded-2xl p-4 flex items-start space-x-3.5 border border-solar/20">
                      <TrendingUp className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Compounded 25-Year Protection</h4>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Your system yields <strong className="text-emerald-600">₹{stats.cumulative25Y.toLocaleString('en-IN')}</strong> in cumulative grid credit value, accounting for a steady 5.2% compounding state tariff inflation.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'subsidy' && (
                  <div className="space-y-4">
                    <div className="bg-solar/5 border border-solar/20 rounded-2xl p-4 space-y-2">
                      <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-solar block">
                        PM-Surya Ghar Scheme Eligibility Breakdown
                      </span>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        National solar subsidy calculations guarantee flat direct-bank incentives for residential rooftop arrays:
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center space-y-1">
                        <span className="text-[10px] font-mono text-slate-500 uppercase block font-bold">1 kW Capacity</span>
                        <span className="text-sm font-black text-slate-900">₹30,000 Subsidy</span>
                        <span className="text-[9px] text-slate-550 block">Direct bank transfer</span>
                      </div>
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center space-y-1">
                        <span className="text-[10px] font-mono text-slate-500 uppercase block font-bold">2 kW Capacity</span>
                        <span className="text-sm font-black text-slate-900">₹60,000 Subsidy</span>
                        <span className="text-[9px] text-slate-550 block">Direct bank transfer</span>
                      </div>
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center space-y-1">
                        <span className="text-[10px] font-mono text-slate-600 uppercase block font-bold">3 kW and Above</span>
                        <span className="text-sm font-black text-solar-dark">₹78,000 Subsidy</span>
                        <span className="text-[9px] text-slate-550 block">Maximum capping limit</span>
                      </div>
                    </div>

                    <div className="pt-3 flex items-start space-x-2.5 text-xs text-slate-600">
                      <span className="text-solar shrink-0">✔</span>
                      <p>Eligible subsidy credits of <strong className="text-slate-900">₹{stats.governmentSubsidy.toLocaleString('en-IN')}</strong> will be validated on the Central National Portal and disbursed directly into your bank account within 30 days of bidirectional meter installation.</p>
                    </div>
                  </div>
                )}

                {activeTab === 'policy' && (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 text-solar-dark font-bold font-display text-sm">
                      <span className="uppercase font-mono text-xs tracking-wider bg-solar/10 px-2 py-1 rounded">
                        {stateConfig?.name || "State"} Guidelines
                      </span>
                    </div>

                    <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3.5">
                      <p className="text-sm text-slate-800 leading-relaxed font-medium">
                        {stateConfig?.subsidyNotes}
                      </p>
                      
                      {selectedStateKey === 'uttar_pradesh' && (
                        <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-xl flex items-center justify-between text-xs text-emerald-750 font-semibold">
                          <span>UP State Subsidy Eligible Amount:</span>
                          <span className="font-mono text-sm">₹{stats.extraStateSubsidy.toLocaleString('en-IN')}</span>
                        </div>
                      )}
                    </div>

                    <div className="text-xs text-slate-600 leading-relaxed flex items-center space-x-2 mt-2">
                      <span className="text-solar shrink-0">💡</span>
                      <p>Our liaison officers coordinate all formal DISCOM applications, structural permits, and net metering NOC clearances on your behalf.</p>
                    </div>
                  </div>
                )}

              </div>

            </div>

            {/* Quick Action Block */}
            <div className="bg-gradient-to-r from-solar/10 to-blue-500/10 border border-solar/20 p-6 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <h4 className="font-bold font-display text-slate-900 text-sm flex items-center justify-center sm:justify-start space-x-2">
                  <span>Get an Exact 3D Satellite Solar Report</span>
                </h4>
                <p className="text-xs text-slate-600">
                  Select <strong className="text-slate-900">{stateConfig?.name} ({selectedDiscom || "your DISCOM"})</strong> to lock in state-specific price estimates.
                </p>
              </div>
              <button
                onClick={() => {
                  const el = document.getElementById('contact');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center bg-solar hover:bg-solar-dark text-white font-bold px-5 py-3 rounded-xl text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-lg shadow-solar/10 group shrink-0"
              >
                <span>Get Free Quote for {stateConfig?.name}</span>
                <ChevronRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
