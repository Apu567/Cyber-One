import React from 'react';
import { Check, Image, Layers, Sparkles, Heart, Shirt, Home, LucideIcon } from 'lucide-react';
import { Service } from '../types';
import BeforeAfterSlider from './BeforeAfterSlider';

// We map icon names to Lucide icon components
const iconMap: Record<string, LucideIcon> = {
  Image: Image,
  Layers: Layers,
  Sparkles: Sparkles,
  Smile: Heart, // We use Heart for beauty retouching like screenshot
  UserCheck: Shirt, // Shirt for Ghost Mannequin
  Home: Home,
};

interface ServiceCardProps {
  key?: string | number;
  service: Service;
  onFreeTrial: (serviceId: string) => void;
  onGetQuote: (serviceId: string) => void;
  onViewDetails: (service: Service) => void;
}

export default function ServiceCard({
  service,
  onFreeTrial,
  onGetQuote,
  onViewDetails
}: ServiceCardProps) {
  const HeaderIcon = iconMap[service.iconName] || Image;

  // Header background colors tailored to look exactly like the screenshot
  let headerBgClass = "bg-[#0B1328]"; // Dark Blue-gray for premium look
  if (service.id === "beauty-retouching") {
    headerBgClass = "bg-[#0E1B3E]"; // Crimson-tint or deep beauty luxury blue
  }

  return (
    <div 
      id={`card-${service.id}`} 
      className="bg-white rounded-xl shadow-md border border-gray-150 overflow-hidden flex flex-col hover:-translate-y-1 hover:scale-[1.008] hover:border-orange-300/85 hover:shadow-2xl transition-all duration-300"
    >
      
      {/* Header bar */}
      <div className={`${headerBgClass} text-white px-4 py-2 flex items-center space-x-2 font-sans font-bold text-xs tracking-wide shadow-inner`}>
        <HeaderIcon className="w-3.5 h-3.5 text-orange-400 shrink-0" />
        <span>{service.name}</span>
      </div>

      {/* Body parts: Image comparison slider left, info sheet right */}
      <div className="p-3 md:py-3 md:px-4.5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        
        {/* Left Part: Slider (5cols on wide screen) */}
        <div className="lg:col-span-5 w-full">
          <BeforeAfterSlider
            beforeImage={service.beforeImage}
            afterImage={service.afterImage}
            beforeLabel="Before"
            afterLabel="After"
          />
        </div>

        {/* Right Part: Deliverables, Rates table, Buttons (7cols on wide screen) */}
        <div className="lg:col-span-7 flex flex-col justify-between h-full space-y-3.5">
          
          {/* Subheaders grid: 3-column stats with line vertical dividers */}
          <div className="grid grid-cols-3 gap-2 text-center border-b border-gray-100 pb-2.5">
            
            {/* Price section */}
            <div className="flex flex-col items-center">
              <span className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">Price starts from</span>
              <span className="text-2xl md:text-3xl font-extrabold text-orange-500 font-sans tracking-tight mt-0.5">{service.basePrice}</span>
              <span className="text-[11px] text-gray-500 font-bold uppercase mt-0.5">per image</span>
            </div>

            {/* Capacity section */}
            <div className="flex flex-col items-center border-x border-gray-150">
              <span className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">We can deliver</span>
              <span className="text-2xl md:text-3xl font-extrabold text-[#10B981] font-sans tracking-tight mt-0.5">{service.delivery}</span>
              <span className="text-[11px] text-gray-500 font-bold uppercase mt-0.5">images/day</span>
            </div>

            {/* Discount section */}
            <div className="flex flex-col items-center">
              <span className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">Discount Upto</span>
              <span className="text-2xl md:text-3xl font-extrabold text-[#10B981] font-sans tracking-tight mt-0.5">{service.discount}</span>
              <span className="text-[11px] text-gray-500 font-bold uppercase mt-0.5">on bulk order</span>
            </div>

          </div>

          {/* Pricing detail Checklist rows (5 list items) */}
          <div className="space-y-1 py-0.5">
            {service.details.map((detail, idx) => (
              <div 
                key={idx} 
                className="flex items-center justify-between py-1 border-b border-gray-50/50 hover:bg-neutral-50/40 px-1 rounded transition"
              >
                {/* Left: Check & Label */}
                <div className="flex items-center space-x-2 text-gray-750 min-w-0">
                  <Check className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  <span className="font-semibold text-neutral-800 text-xs md:text-[13px] truncate">{detail.label}</span>
                </div>

                {/* Right: Price value & Sub-class category */}
                <div className="flex items-center space-x-3 shrink-0 ml-4">
                  <span className="font-extrabold text-neutral-900 font-mono text-xs md:text-sm text-right w-12">{detail.price}</span>
                  <span className="text-[10px] text-gray-500 bg-gray-50 border border-gray-150 px-2 py-0.5 rounded-full font-sans font-medium tracking-tight shrink-0">
                    {detail.afterLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Action Row containing the 3 buttons: Free Trial, Get a Quote, View Details */}
          <div className="grid grid-cols-3 gap-3 pt-1">
            
            {/* Free Trial Button */}
            <button
              id={`btn-trial-${service.id}`}
              onClick={() => onFreeTrial(service.id)}
              className="py-2.5 bg-cyber-orange hover:bg-cyber-orange-hover text-white text-xs font-bold rounded-lg text-center shadow-sm select-none transition-all duration-200 uppercase hover:shadow cursor-pointer tracking-wider transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Free Trial
            </button>

            {/* Get a Quote Button */}
            <button
              id={`btn-quote-${service.id}`}
              onClick={() => onGetQuote(service.id)}
              className="py-2.5 bg-cyber-blue hover:bg-cyber-blue/90 text-white text-xs font-bold rounded-lg text-center shadow-sm select-none transition-all duration-200 uppercase hover:shadow cursor-pointer tracking-wider transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Get a Quote
            </button>

            {/* View Details Button */}
            <button
              id={`btn-detail-${service.id}`}
              onClick={() => onViewDetails(service)}
              className="py-2.5 bg-cyber-navy hover:bg-cyber-slate text-white text-xs font-bold rounded-lg text-center shadow-sm select-none transition-all duration-200 uppercase hover:shadow cursor-pointer tracking-wider transform hover:scale-[1.02] active:scale-[0.98]"
            >
              View Details
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}
