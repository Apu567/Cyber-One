import React, { useState } from 'react';
import { MessageCircle, Mail, Phone, ChevronDown, Menu, X } from 'lucide-react';

interface NavbarProps {
  onQuoteClick: () => void;
  onFreeTrialClick: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ onQuoteClick, onFreeTrialClick, activeTab, setActiveTab }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleTabChange = (tab: string, hash?: string) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    }
  };

  return (
    <header className="w-full sticky top-0 bg-white/95 backdrop-blur-md z-40 shadow-sm border-b border-gray-100">
      
      {/* Top Communication Bar */}
      <div className="w-full bg-[#030914] text-gray-300 text-xs py-2 px-4 shadow-inner">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0 text-[11px] font-sans">
          
          {/* Welcome Message or Quote prompt */}
          <div className="flex items-center space-x-2 text-gray-400">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Est. Turnaround: 2-24 hours worldwide</span>
          </div>

          {/* Right Communication Details */}
          <div className="flex flex-wrap justify-center items-center gap-x-5 gap-y-1 font-medium font-sans">
            <a 
              href="#live-chat" 
              onClick={(e) => { e.preventDefault(); onFreeTrialClick(); }} 
              className="flex items-center space-x-1 hover:text-cyber-orange transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-cyber-orange" />
              <span>Live Chat</span>
            </a>
            <a 
              href="mailto:info@cyberone.com" 
              className="flex items-center space-x-1 hover:text-cyber-orange transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-cyber-orange" />
              <span>info@cyberone.com</span>
            </a>
            <a 
              href="tel:+8801999884444" 
              className="flex items-center space-x-1 hover:text-cyber-orange transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-cyber-orange" />
              <span>+880 1999-88-4444</span>
            </a>
          </div>

        </div>
      </div>

      {/* Main Core Navbar */}
      <div className="w-full bg-white text-neutral-900 py-3.5 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          {/* Logo with Cyber + One in orange */}
          <button 
            onClick={() => handleTabChange('home')} 
            className="flex items-center space-x-1 select-none cursor-pointer focus:outline-none"
          >
            <span className="text-2xl font-black tracking-tight text-cyber-navy font-sans">
              Cyber<span className="text-cyber-orange font-extrabold">One</span>
            </span>
          </button>

          {/* Center Navigation links - Desktop */}
          <nav className="hidden md:flex items-center space-x-7 text-sm font-semibold text-neutral-700">
            
            <button 
              onClick={() => handleTabChange('home')} 
              className={`relative py-1 cursor-pointer transition-all duration-200 select-none transform hover:scale-[1.04] focus:outline-none ${
                activeTab === 'home' ? 'text-cyber-orange font-bold border-b-2 border-cyber-orange' : 'hover:text-cyber-orange'
              }`}
            >
              Home
            </button>
            
            <button 
              onClick={() => handleTabChange('services')} 
              className={`relative py-1 cursor-pointer transition-all duration-200 select-none transform hover:scale-[1.04] focus:outline-none ${
                activeTab === 'services' ? 'text-cyber-orange font-bold border-b-2 border-cyber-orange' : 'hover:text-cyber-orange'
              }`}
            >
              Services
            </button>

            <button 
              onClick={() => handleTabChange('portfolio')} 
              className={`relative py-1 cursor-pointer transition-all duration-200 select-none transform hover:scale-[1.04] focus:outline-none ${
                activeTab === 'portfolio' ? 'text-cyber-orange font-bold border-b-2 border-cyber-orange' : 'hover:text-cyber-orange'
              }`}
            >
              Portfolio
            </button>

            <button 
              onClick={() => handleTabChange('blog')} 
              className={`relative py-1 cursor-pointer transition-all duration-200 select-none transform hover:scale-[1.04] focus:outline-none ${
                activeTab === 'blog' ? 'text-cyber-orange font-bold border-b-2 border-cyber-orange' : 'hover:text-cyber-orange'
              }`}
            >
              Blog
            </button>

            <button 
              onClick={() => handleTabChange('contact')} 
              className={`relative py-1 cursor-pointer transition-all duration-200 select-none transform hover:scale-[1.04] focus:outline-none ${
                activeTab === 'contact' ? 'text-cyber-orange font-bold border-b-2 border-cyber-orange' : 'hover:text-cyber-orange'
              }`}
            >
              Contact Us
            </button>

          </nav>

          {/* Right Action buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={onQuoteClick}
              className="px-5 py-2.5 bg-cyber-orange hover:bg-cyber-orange-hover text-white text-xs font-bold rounded-lg transition-all duration-200 shadow-sm uppercase tracking-wider cursor-pointer transform hover:scale-[1.02]"
            >
              Get a Quote
            </button>
          </div>

          {/* Mobile Hamburguer button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-neutral-800 p-1.5 hover:bg-neutral-50 rounded-lg transition focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-[100%] left-0 right-0 bg-white border-b border-gray-200 shadow-xl py-4 h-auto z-40 px-6 space-y-4 text-left">
          <nav className="flex flex-col space-y-3.5 text-sm font-semibold text-neutral-700">
            <button onClick={() => handleTabChange('home')} className="w-full text-left hover:text-cyber-orange cursor-pointer">Home</button>
            <button onClick={() => handleTabChange('services')} className="w-full text-left hover:text-cyber-orange cursor-pointer">Services</button>
            <button onClick={() => handleTabChange('portfolio')} className="w-full text-left hover:text-cyber-orange cursor-pointer">Portfolio</button>
            <button onClick={() => handleTabChange('blog')} className="w-full text-left hover:text-cyber-orange cursor-pointer">Blog</button>
            <button onClick={() => handleTabChange('contact')} className="w-full text-left hover:text-cyber-orange cursor-pointer">Contact Us</button>
          </nav>
          
          <div className="pt-2 flex flex-col space-y-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onQuoteClick(); }}
              className="w-full text-center py-2.5 bg-cyber-orange hover:bg-cyber-orange-hover text-white text-xs font-bold rounded-lg uppercase tracking-wider"
            >
              Get a Quote
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onFreeTrialClick(); }}
              className="w-full text-center py-2.5 border border-cyber-orange text-cyber-orange text-xs font-bold rounded-lg uppercase tracking-wider"
            >
              Free 1-Image Trial
            </button>
          </div>
        </div>
      )}

    </header>
  );
}
