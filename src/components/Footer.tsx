import React from 'react';
import { Zap, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="app-footer" className="bg-slate-950 text-slate-400 border-t border-slate-900 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-slate-900">
          
          {/* Brand block (col 4) */}
          <div className="md:col-span-4 space-y-6">
            <div 
              className="flex items-center space-x-2 cursor-pointer w-fit"
              onClick={() => onNavigate('home')}
            >
              <div className="p-2 bg-solar rounded-lg flex items-center justify-center text-slate-950 font-bold">
                <Zap className="h-5 w-5 fill-current" />
              </div>
              <span className="text-xl font-bold font-display tracking-tight text-white">
                PVCraft<span className="text-solar"> Solution</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Engineering sustainable energy autonomy for homes and businesses. Built on tier-1 physical hardware, professional integrity, and guaranteed performance metrics.
            </p>
            {/* Social handles */}
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-slate-900 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-solar transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-slate-900 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-solar transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-slate-900 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-solar transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Nav Links (col 2.5) */}
          <div className="md:col-span-2.5 space-y-4">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest font-mono">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => onNavigate('benefits')} className="hover:text-solar transition-colors text-left cursor-pointer">
                  Key Benefits
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-solar transition-colors text-left cursor-pointer">
                  Solar Services
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('process')} className="hover:text-solar transition-colors text-left cursor-pointer">
                  How It Works
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('why-us')} className="hover:text-solar transition-colors text-left cursor-pointer">
                  Why PVCraft
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('calculator')} className="hover:text-solar transition-colors text-left cursor-pointer">
                  Savings Calculator
                </button>
              </li>
            </ul>
          </div>

          {/* Offerings (col 2.5) */}
          <div className="md:col-span-2.5 space-y-4">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest font-mono">
              Our Solutions
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-solar transition-colors text-left cursor-pointer">Residential Solar</button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-solar transition-colors text-left cursor-pointer">Commercial Solar</button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-solar transition-colors text-left cursor-pointer">Emergency Battery Setup</button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-solar transition-colors text-left cursor-pointer">Routine Maintenance</button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-solar transition-colors text-left cursor-pointer">LIDAR Site Audit</button>
              </li>
            </ul>
          </div>

          {/* Contact Details (col 3) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest font-mono">
              Main Office
            </h4>
            <ul className="space-y-3.5 text-sm text-slate-400">
              <li className="flex items-start space-x-2.5">
                <MapPin className="h-4 w-4 text-solar shrink-0 mt-0.5" />
                <span>Sector 43, Golf Course Road, Gurugram, Haryana - 122002</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="h-4 w-4 text-solar shrink-0" />
                <span>+91 1800-202-3111</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="h-4 w-4 text-solar shrink-0" />
                <span>design@pvcraftsolution.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; 2026 PVCraft Solution Private Limited. All rights reserved. MNRE Channel Partner | CIN: U40106HR2026PTC109201.
          </div>
          
          <div className="flex items-center space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <button 
              onClick={handleScrollTop}
              className="p-2.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-lg text-slate-400 hover:text-white transition-all flex items-center space-x-1 cursor-pointer"
              title="Scroll to Top"
            >
              <span className="sr-only">Scroll to Top</span>
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
