import React, { useState, useEffect } from 'react';
import { Menu, X, Zap } from 'lucide-react';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  activePage: string;
}

export default function Header({ onNavigate, activePage }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Benefits', id: 'benefits' },
    { label: 'Services', id: 'services' },
    { label: 'Process', id: 'process' },
    { label: 'Why PVCraft', id: 'why-us' },
    { label: 'Calculator', id: 'calculator' },
    { label: 'Projects', id: 'gallery' },
    { label: 'FAQs', id: 'faq' }
  ];

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    onNavigate(id);
  };

  // On subpages, we want a solid/blur background always so text doesn't overlap. On home page, we fade from transparent.
  const isSubpage = activePage !== 'home' && activePage !== 'hero';
  const showSolidHeader = isScrolled || isSubpage;

  return (
    <header
      id="app-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        showSolidHeader
          ? 'bg-white/80 backdrop-blur-lg shadow-sm border-b border-slate-200 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            id="header-logo"
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => handleLinkClick('home')}
          >
            <div className="p-2 bg-solar rounded-lg flex items-center justify-center text-white font-bold transition-transform hover:scale-105">
              <Zap className="h-5 w-5 fill-current" />
            </div>
            <span className="text-xl font-bold font-display tracking-tight text-slate-950">
              PVCraft<span className="text-solar"> Solution</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden lg:flex items-center space-x-7">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleLinkClick(item.id)}
                  className={`relative text-sm font-semibold transition-all duration-200 cursor-pointer py-1.5 px-0.5 ${
                    isActive
                      ? 'text-solar font-bold'
                      : 'text-slate-600 hover:text-solar'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-solar rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <button
              id="desktop-cta-btn"
              onClick={() => handleLinkClick('contact')}
              className={`font-semibold px-5 py-2.5 rounded-lg text-sm transition-all duration-200 shadow-lg cursor-pointer ${
                activePage === 'contact'
                  ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-slate-900/10'
                  : 'bg-solar hover:bg-solar-dark text-white shadow-solar/15 hover:shadow-solar/25'
              }`}
            >
              Get a Free Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-slate-950 p-1"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div 
          id="mobile-nav-panel"
          className="lg:hidden bg-white border-b border-slate-200 absolute top-full left-0 right-0 shadow-xl overflow-hidden animate-fade-in-up"
        >
          <div className="px-4 pt-3 pb-6 space-y-3">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleLinkClick(item.id)}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors ${
                    isActive
                      ? 'text-solar bg-slate-100 font-bold'
                      : 'text-slate-600 hover:text-solar hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-4 border-t border-slate-200">
              <button
                onClick={() => handleLinkClick('contact')}
                className="w-full text-center bg-solar hover:bg-solar-dark text-white font-semibold px-4 py-3 rounded-lg text-sm transition-all shadow-md"
              >
                Get a Free Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
