import React from 'react';
import { Award, Clock, ShieldCheck, Headphones, LucideIcon } from 'lucide-react';
import { features } from '../data';

// Path to the generated hero image
const HERO_IMAGE_URL = "/src/assets/images/hero_editing_workspace_1782066528936.jpg";

const iconMap: Record<string, LucideIcon> = {
  Award: Award,
  Clock: Clock,
  ShieldCheck: ShieldCheck,
  Headphones: Headphones,
};

interface HeroProps {
  onQuoteClick: () => void;
}

export default function Hero({ onQuoteClick }: HeroProps) {
  return (
    <section className="relative bg-cyber-dark text-white">
      
      {/* Decorative ambient radial highlights in the corners */}
      <div className="absolute top-0 left-[20%] w-[500px] h-[500px] bg-cyber-blue/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyber-orange/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Hero Core Block */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-10 pb-28 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Column: Text & Breadcrumb */}
        <div className="lg:col-span-6 space-y-5">
          
          {/* Breadcrumb */}
          <div className="flex items-center space-x-1.5 text-xs text-gray-400 font-medium select-none">
            <a href="#home" className="hover:text-cyber-orange transition-colors">Home</a>
            <span>&gt;</span>
            <span className="text-cyber-orange font-semibold font-mono">Pricing</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-sans tracking-tight leading-tight">
            Pricing <span className="text-cyber-orange font-extrabold">Plan</span>
          </h1>

          {/* Subtitle description */}
          <p className="text-gray-300 text-sm md:text-base leading-relaxed font-medium max-w-xl">
            Professional photo editing services at unbeatable prices. Choose the plan that's right for your business. Start on demand, scale instantly, and enjoy consistent magazine-quality results.
          </p>

          {/* Action tags */}
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={onQuoteClick}
              className="px-6 py-3 bg-cyber-orange hover:bg-cyber-orange-hover text-white text-xs font-bold rounded-lg transition-all shadow-md uppercase tracking-wider cursor-pointer transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Get Custom Quotation
            </button>
            <a
              href="#catalog"
              className="px-6 py-3 border border-gray-650 hover:border-white hover:bg-neutral-800 text-white text-xs font-bold rounded-lg transition-all text-center uppercase tracking-wider transform hover:scale-[1.02]"
            >
              Browse Catalog
            </a>
          </div>

        </div>

        {/* Right Column: Visual Laptop Workspace showcasing portrait retouches */}
        <div className="lg:col-span-6 flex justify-center w-full">
          <div className="relative group w-full max-w-lg overflow-hidden rounded-2xl border border-gray-750/70 shadow-2xl shadow-blue-900/10">
            
            {/* The real generated computer workspace backdrop */}
            <img 
              src={HERO_IMAGE_URL} 
              alt="Professional Photo Editing Studio Setup" 
              className="w-full object-cover aspect-16/9 hover:scale-102 transition duration-700"
              referrerPolicy="no-referrer"
            />

            {/* Glowing neon border filter */}
            <div className="absolute inset-0 bg-gradient-to-t from-cyber-dark via-transparent to-transparent opacity-60"></div>
            
            {/* Visual labels overlay */}
            <div className="absolute bottom-3 left-3 bg-cyber-orange/95 backdrop-blur-sm text-white text-[10px] uppercase tracking-widest font-extrabold px-2.5 py-1 rounded-md shadow flex items-center space-x-1.5 animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
              <span>Ultra HD Retouch Engine</span>
            </div>
          </div>
        </div>

      </div>

      {/* Floating features container block (Overlaps section border at bottom) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 select-none">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 -mt-20 border border-gray-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-neutral-800">
          {features.map((feature, idx) => {
            const Icon = iconMap[feature.icon] || Award;
            return (
              <div 
                key={idx} 
                className="flex items-start space-x-4 p-2 rounded-xl hover:bg-gray-50/50 transition duration-200"
              >
                
                {/* Circular Icon background matching screenshot colors */}
                <div className={`w-12 h-12 rounded-full border flex items-center justify-center shrink-0 shadow-sm ${feature.color}`}>
                  <Icon className="w-5 h-5 stroke-[2.5]" />
                </div>

                {/* Text Block */}
                <div className="space-y-1">
                  <h3 className="font-bold text-neutral-900 text-sm tracking-wide font-sans">{feature.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed font-medium">{feature.description}</p>
                </div>

              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
}
