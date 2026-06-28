import React, { useState } from 'react';
import { 
  Check, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  Image, 
  Layers, 
  Sparkles, 
  Heart, 
  Shirt, 
  Home, 
  Clock, 
  Phone, 
  Zap, 
  ArrowRight, 
  Star, 
  ShieldCheck, 
  Mail, 
  Sliders, 
  Calculator, 
  Search, 
  DollarSign, 
  Percent,
  Download,
  Award
} from 'lucide-react';
import { services } from '../data';
import { Service } from '../types';
import ServiceCard from './ServiceCard';

const iconMap: Record<string, any> = {
  Image: Image,
  Layers: Layers,
  Sparkles: Sparkles,
  Smile: Heart,
  UserCheck: Shirt,
  Home: Home,
};

// Base price mapper in cents for calculation
const basePriceMap: Record<string, number> = {
  "image-masking": 30,
  "background-removal": 25,
  "photo-retouching": 35,
  "beauty-retouching": 60,
  "ghost-mannequin": 45,
  "real-estate": 50,
};

export default function ServicesPage({
  onFreeTrial,
  onGetQuote,
  onViewDetails
}: {
  onFreeTrial: (serviceId: string) => void;
  onGetQuote: (serviceId: string) => void;
  onViewDetails: (service: Service) => void;
}) {
  // Calculator state
  const [calcServiceId, setCalcServiceId] = useState<string>("image-masking");
  const [calcVolume, setCalcVolume] = useState<number>(350);
  
  // SLA tier active tabs
  const [activeTier, setActiveTier] = useState<'standard' | 'enterprise' | 'rush'>('standard');
  
  // Price grid filter and search states
  const [priceSearchQuery, setPriceSearchQuery] = useState<string>("");
  const [priceCategoryFilter, setPriceCategoryFilter] = useState<string>("all");

  const extendedDescriptions: Record<string, string> = {
    "image-masking": "Surgical pixel-level extraction for complex objects like fine hair, fur, transparent meshes, or detailed jewelry models. Essential for high-end catalogs.",
    "background-removal": "Clean, lightning-fast background extraction and replacement. Whether converting items to standard Amazon/Shopify pure white voids or custom transparent frames.",
    "photo-retouching": "Complete brightness and chromatic calibration, digital dust & fingerprint eradication, lens distortion corrections, and high-frequency separations.",
    "beauty-retouching": "High-end fashion editorial skin perfection. Retaining beautiful native pore texture structures while neutralizing blemishes and aligning skin tones flawlessly.",
    "ghost-mannequin": "Compositing separately captured neck joints, collars, sleeve cuffs, and hems into a single, cohesive hollow 3D apparel drape representation.",
    "real-estate": "Blending multi-bracket HDR architectural exposures, neutralizing color casts from indoor lighting sources, and replacing dull windows with dynamic views."
  };

  // Compare packages metrics
  const packages = {
    standard: {
      title: "Standard SLA",
      turnaround: "24 Hours SLA",
      support: "Email Support",
      bestFor: "Growing Shopify stores & independent studios",
      benefits: [
        "Full pixel-perfect hand-drawn clipping paths",
        "Standard sRGB calibrated files",
        "Standard ground drop shadow",
        "1-round priority revisions",
        "Purged safe server hosting"
      ]
    },
    enterprise: {
      title: "Enterprise Core SLA",
      turnaround: "12-24 Hours SLA",
      support: "Dedicated Account Manager + SLA Guarantee",
      bestFor: "Global retail brands, massive product inventories & large photo studios",
      benefits: [
        "Advanced high-precision hair and multi-object extraction",
        "CMYK & AdobeRGB digital color profiling",
        "Multi-layered custom contact shadows & reflection creation",
        "Continuous live feedback revisions & API integrations",
        "Dedicated production bandwidth of up to 5,000+ files daily",
        "Legally binding corporate NDAs signed beforehand"
      ]
    },
    rush: {
      title: "Priority Rush SLA",
      turnaround: "2-12 Hours Guaranteed Rush",
      support: "24/7/365 Emergency Phone Line & Ticket priority",
      bestFor: "Urgent advertising campaigns and seasonal book launches",
      benefits: [
        "Guaranteed rapid production queue slotting",
        "Full high-end retouching on accelerated timeframes",
        "Continuous dual-timezone parallel editor delivery",
        "Direct Slack or WhatsApp hot-channel with production leads",
        "Instant micro-batch deliveries as processed"
      ]
    }
  };

  // Live calculator calculations
  const getCalculatorMetrics = () => {
    const rawBase = basePriceMap[calcServiceId] || 30; // in cents
    
    // Determine discount multiplier based on volume
    let discountPercent = 0;
    if (calcVolume >= 100 && calcVolume < 300) {
      discountPercent = 15;
    } else if (calcVolume >= 300 && calcVolume < 1000) {
      discountPercent = 25;
    } else if (calcVolume >= 1000) {
      discountPercent = 40;
    }

    const priceCents = rawBase * (1 - discountPercent / 100);
    const unitPrice = priceCents / 100;
    const totalPrice = unitPrice * calcVolume;

    // Delivery time estimation
    let deliveryTime = "24 Hours SLA";
    if (calcVolume <= 150) {
      deliveryTime = "6 - 12 Hours Guaranteed";
    } else if (calcVolume <= 600) {
      deliveryTime = "12 - 24 Hours SLA";
    } else {
      deliveryTime = "24 - 48 Hours max";
    }

    // Parallel editors count
    const parallelEditors = Math.max(1, Math.ceil(calcVolume / 150));

    return {
      baseUnitPrice: rawBase / 100,
      discountPercent,
      finalUnitPrice: unitPrice,
      totalCost: totalPrice,
      deliveryTime,
      parallelEditors
    };
  };

  const metrics = getCalculatorMetrics();

  // Consolidate all sub-deliverables for search and browse pricing table
  const allPriceItems: Array<{
    serviceId: string;
    serviceName: string;
    itemName: string;
    price: string;
    afterLabel: string;
  }> = [];

  services.forEach(service => {
    service.details.forEach(detail => {
      allPriceItems.push({
        serviceId: service.id,
        serviceName: service.name,
        itemName: detail.label,
        price: detail.price,
        afterLabel: detail.afterLabel || ""
      });
    });
  });

  const filteredPriceItems = allPriceItems.filter(item => {
    const matchesSearch = item.itemName.toLowerCase().includes(priceSearchQuery.toLowerCase()) || 
                          item.serviceName.toLowerCase().includes(priceSearchQuery.toLowerCase());
    const matchesCategory = priceCategoryFilter === "all" || item.serviceId === priceCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="w-full space-y-14 animate-fade-in text-left">
      
      {/* 1. Header Box Section */}
      <div className="max-w-4xl mx-auto pt-4 select-none text-center">
        <div className="relative overflow-hidden bg-slate-50 border border-slate-200/60 rounded-3xl p-6 md:p-10 space-y-4 shadow-sm">
          <div className="absolute top-0 right-0 w-36 h-36 bg-cyber-orange/5 rounded-full blur-2xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-44 h-44 bg-cyber-blue/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <span className="text-xs font-black uppercase tracking-widest text-cyber-orange">Commercial Solutions & Pricing</span>
          <h2 className="relative text-3xl md:text-4xl font-extrabold font-sans text-cyber-navy tracking-tight z-10">
            Services & <span className="text-cyber-orange">Integrated Rates</span>
          </h2>

          <div className="relative flex items-center justify-center space-x-4 max-w-xs mx-auto z-10">
            <div className="h-[1.5px] bg-gray-200 grow rounded-full opacity-60"></div>
            <div className="p-2 bg-white rounded-full border border-gray-150 text-gray-400 shadow-sm">
              <Layers className="w-5 h-5 stroke-[2] text-cyber-orange" />
            </div>
            <div className="h-[1.5px] bg-gray-200 grow rounded-full opacity-60"></div>
          </div>

          <p className="relative text-gray-500 text-xs md:text-sm font-semibold max-w-2xl mx-auto leading-relaxed z-10">
            Discover our comprehensive suite of industrial commercial photo post-production verticals. From ultra-precise jewelry clipping paths to ghost mannequin composites, with highly transparent volume-scaled rates.
          </p>
        </div>
      </div>

      {/* 2. Core Service Verticals Grid with dynamic overview */}
      <div className="space-y-6">
        <div className="border-b border-gray-100 pb-3 flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <h3 className="text-lg font-black text-cyber-navy font-sans tracking-tight">Our Core Post-Production Verticals</h3>
            <p className="text-xs text-gray-500 font-semibold">Click View Details for a deep-dive specifications chart of each service.</p>
          </div>
          <div className="flex items-center space-x-2 text-xs font-bold text-gray-400">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            <span>All Channels Live & Active</span>
          </div>
        </div>

        <div className="flex flex-col gap-9 pt-4">
          {services.map((item) => (
            <ServiceCard
              key={item.id}
              service={item}
              onFreeTrial={onFreeTrial}
              onGetQuote={onGetQuote}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      </div>

      {/* 3. NEW: Interactive Bulk Pricing & Quote Calculator (Merged & Upgraded Section) */}
      <div className="bg-white rounded-3xl border border-gray-150 shadow-sm p-6 md:p-8 space-y-6">
        <div className="border-b border-gray-100 pb-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-cyber-orange">Live Estimation</span>
          <h3 className="text-xl md:text-2xl font-extrabold text-cyber-navy font-sans tracking-tight">
            Interactive Bulk Discount Calculator
          </h3>
          <p className="text-xs text-gray-500 font-semibold max-w-xl">
            Choose your service, slide your image batch size, and see your customized volume pricing & SLA timeline take effect instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Input Form (5 Cols) */}
          <div className="lg:col-span-5 space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase text-gray-400 block tracking-wider">Select Retouching Category:</label>
                <div className="grid grid-cols-2 gap-2">
                  {services.map((s) => {
                    const isSelected = calcServiceId === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setCalcServiceId(s.id)}
                        className={`p-2.5 rounded-xl border text-left text-xs font-bold transition flex items-center space-x-2 cursor-pointer ${
                          isSelected 
                            ? "border-cyber-orange bg-cyber-orange/5 text-cyber-navy" 
                            : "border-gray-200 hover:border-gray-300 bg-white text-gray-600"
                        }`}
                      >
                        <span className="text-base">{s.id === 'image-masking' ? '💎' : s.id === 'background-removal' ? '✂️' : s.id === 'photo-retouching' ? '✨' : s.id === 'beauty-retouching' ? '👗' : s.id === 'ghost-mannequin' ? '👤' : '🏢'}</span>
                        <span className="truncate">{s.name.replace(" Services", "").replace(" Photo Editing", "")}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Slider Input */}
              <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-150">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-gray-500 uppercase tracking-wider">Batch Size Volume:</span>
                  <span className="font-mono text-base font-black text-cyber-navy px-2.5 py-1 bg-white border border-gray-150 rounded-lg shadow-2xs">
                    {calcVolume} <span className="text-xs font-semibold text-gray-400">images</span>
                  </span>
                </div>

                <input 
                  type="range" 
                  min="10" 
                  max="5000" 
                  step="10" 
                  value={calcVolume}
                  onChange={(e) => setCalcVolume(Number(e.target.value))}
                  className="w-full accent-cyber-orange cursor-pointer py-1"
                />

                {/* Range markers for discounts */}
                <div className="grid grid-cols-4 text-[9px] text-gray-400 font-mono font-bold pt-1 text-center select-none">
                  <div>
                    <span className="block font-black text-gray-500">10+</span>
                    <span>Base rate</span>
                  </div>
                  <div>
                    <span className="block text-cyber-orange font-black">100+</span>
                    <span>15% Off</span>
                  </div>
                  <div>
                    <span className="block text-cyber-orange font-black">300+</span>
                    <span>25% Off</span>
                  </div>
                  <div>
                    <span className="block text-emerald-600 font-black">1000+</span>
                    <span>40% Off</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick action trials info box */}
            <div className="bg-[#030914] text-white p-4 rounded-xl border border-gray-800 space-y-2 text-xs">
              <div className="flex items-center space-x-1.5 text-cyber-orange font-bold uppercase tracking-wider">
                <Star className="w-3.5 h-3.5 fill-cyber-orange text-cyber-orange" />
                <span>Zero Risk Specimen Trial</span>
              </div>
              <p className="text-gray-400 font-medium leading-relaxed">
                Test our speed and precision first. We will edit 1-2 specimen images from your actual batch for free.
              </p>
              <button 
                onClick={() => onFreeTrial(calcServiceId)}
                className="text-xs text-white underline font-bold hover:text-cyber-orange block transition cursor-pointer"
              >
                Submit A Free Specimen File Now
              </button>
            </div>
          </div>

          {/* Right Column: Calculations Breakdown (7 Cols) */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200/60 rounded-2xl p-5 md:p-6 flex flex-col justify-between">
            <div className="space-y-4">
              <h4 className="text-xs font-black uppercase text-gray-400 tracking-wider">Live Quotation Statement:</h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-gray-200">
                {/* Unit Price Display */}
                <div className="bg-white p-3 rounded-xl border border-gray-150 space-y-1">
                  <span className="text-[10px] text-gray-400 block font-bold uppercase tracking-widest">Calculated Unit Rate</span>
                  <div className="flex items-baseline space-x-1.5">
                    <span className="text-2xl font-black text-cyber-orange font-mono">
                      ${metrics.finalUnitPrice.toFixed(2)}
                    </span>
                    <span className="text-[10px] font-semibold text-gray-400">/ image</span>
                  </div>
                  {metrics.discountPercent > 0 ? (
                    <span className="text-[9px] font-black text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded block w-max uppercase tracking-wider">
                      {metrics.discountPercent}% Bulk Discount applied
                    </span>
                  ) : (
                    <span className="text-[9px] font-semibold text-gray-400">Add {100 - calcVolume} more images for 15% discount</span>
                  )}
                </div>

                {/* Total Cost Display */}
                <div className="bg-white p-3 rounded-xl border border-gray-150 space-y-1">
                  <span className="text-[10px] text-gray-400 block font-bold uppercase tracking-widest">Total Estimated Budget</span>
                  <div className="flex items-baseline space-x-1">
                    <span className="text-2xl font-black text-cyber-navy font-mono">
                      ${metrics.totalCost.toFixed(2)}
                    </span>
                    <span className="text-[10px] font-semibold text-gray-400">USD</span>
                  </div>
                  <span className="text-[9px] font-semibold text-gray-400 block leading-tight">
                    Custom tax invoice provided
                  </span>
                </div>
              </div>

              {/* SLA details and assigned team metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1 text-xs">
                <div className="space-y-0.5">
                  <span className="text-[9px] text-gray-400 uppercase font-black tracking-widest block">Standard Base Price</span>
                  <span className="font-semibold text-neutral-700 font-mono">${metrics.baseUnitPrice.toFixed(2)}</span>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[9px] text-gray-400 uppercase font-black tracking-widest block">Total Price Saving</span>
                  <span className="font-bold text-emerald-600 font-mono">
                    -${((metrics.baseUnitPrice - metrics.finalUnitPrice) * calcVolume).toFixed(2)}
                  </span>
                </div>
                <div className="space-y-0.5 col-span-2 sm:col-span-1">
                  <span className="text-[9px] text-gray-400 uppercase font-black tracking-widest block">Est. Delivery SLA</span>
                  <span className="font-bold text-cyber-navy flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5 text-cyber-orange shrink-0" />
                    <span>{metrics.deliveryTime}</span>
                  </span>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[9px] text-gray-400 uppercase font-black tracking-widest block">Assigned Editors</span>
                  <span className="font-bold text-neutral-800">{metrics.parallelEditors} Dedicated Editor{metrics.parallelEditors > 1 ? 's' : ''}</span>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[9px] text-gray-400 uppercase font-black tracking-widest block">Revisions Included</span>
                  <span className="font-bold text-neutral-800">Unlimited Rounds</span>
                </div>
                <div className="space-y-0.5 col-span-2 sm:col-span-1">
                  <span className="text-[9px] text-gray-400 uppercase font-black tracking-widest block">NDA Protection</span>
                  <span className="font-bold text-emerald-600 flex items-center space-x-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>Active NDA</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Quote Action Buttons */}
            <div className="pt-5 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              <button
                type="button"
                onClick={() => onGetQuote(calcServiceId)}
                className="w-full py-3 bg-cyber-orange hover:bg-cyber-orange-hover text-white text-xs font-black rounded-lg uppercase tracking-widest transition shadow-sm cursor-pointer transform hover:scale-[1.01] active:scale-[0.99] text-center"
              >
                Accept Rate & Lock Quote
              </button>
              <button
                type="button"
                onClick={() => onFreeTrial(calcServiceId)}
                className="w-full py-3 bg-white hover:bg-gray-100 text-cyber-navy border border-gray-200 text-xs font-black rounded-lg uppercase tracking-widest transition text-center cursor-pointer"
              >
                Submit Sample Test File
              </button>
            </div>

          </div>

        </div>
      </div>

      {/* 4. NEW: Comprehensive Detailed Price List Grid with Search & Filters */}
      <div className="bg-white rounded-3xl border border-gray-150 shadow-sm p-6 md:p-8 space-y-6">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-100 pb-5">
          <div className="space-y-1 text-left">
            <span className="text-xs font-extrabold uppercase tracking-widest text-cyber-orange">Complete Rates Matrix</span>
            <h3 className="text-xl md:text-2xl font-extrabold text-cyber-navy font-sans tracking-tight">
              Detailed Deliverables Pricing Grid
            </h3>
            <p className="text-xs text-gray-500 font-semibold">
              Browse the absolute baseline price list for every single individual spec-item and file composition type.
            </p>
          </div>

          {/* Table Search & Category Filter Controls */}
          <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full md:w-auto shrink-0">
            {/* Search Input */}
            <div className="relative w-full sm:w-60">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search item rates..."
                value={priceSearchQuery}
                onChange={(e) => setPriceSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-gray-50 hover:bg-gray-100/75 focus:bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-cyber-orange placeholder-gray-400 font-semibold"
              />
            </div>

            {/* Category Select Filter */}
            <select
              value={priceCategoryFilter}
              onChange={(e) => setPriceCategoryFilter(e.target.value)}
              className="w-full sm:w-52 py-2 px-3 text-xs bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-cyber-orange font-bold text-gray-600 cursor-pointer"
            >
              <option value="all">📁 All Retouch Categories</option>
              {services.map(s => (
                <option key={s.id} value={s.id}>
                  {s.name.replace(" Photo Editing", "")}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* The Pricing Table */}
        <div className="overflow-x-auto border border-gray-150 rounded-2xl">
          <table className="w-full text-xs font-semibold text-neutral-800 text-left min-w-[500px]">
            <thead>
              <tr className="bg-[#030914] text-white select-none">
                <th className="p-3.5 font-bold uppercase tracking-wider text-[10px] pl-5">Retouching Category</th>
                <th className="p-3.5 font-bold uppercase tracking-wider text-[10px]">Deliverable Item Specification</th>
                <th className="p-3.5 font-bold uppercase tracking-wider text-[10px]">After-Edit Verification Label</th>
                <th className="p-3.5 font-bold uppercase tracking-wider text-[10px] text-right pr-5">Baseline Per-Image Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredPriceItems.length > 0 ? (
                filteredPriceItems.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition duration-150">
                    <td className="p-3.5 pl-5 font-bold text-cyber-navy">
                      {item.serviceName}
                    </td>
                    <td className="p-3.5 font-semibold text-gray-700">
                      {item.itemName}
                    </td>
                    <td className="p-3.5 text-xs text-gray-400 font-mono font-medium">
                      {item.afterLabel || "Calibrated Delivery"}
                    </td>
                    <td className="p-3.5 text-right pr-5 font-mono font-black text-cyber-orange text-sm">
                      {item.price}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-gray-400 font-mono">
                    No individual deliverables match your active search filter. Try clearing query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pricing notice disclaimer */}
        <div className="p-4 bg-amber-50/50 border border-amber-150 rounded-2xl flex items-start space-x-3 text-xs text-amber-850">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold">Important Rate Customization Notice:</p>
            <p className="text-[11px] leading-relaxed text-amber-800 font-semibold">
              The rates listed in our matrix are standard baseline prices. Multi-layered files, extremely intricate outlines (such as heavy mesh structures or fuzzy materials), and complex model skin corrections might enjoy additional tailored cost optimizations under high monthly retainer agreements. Please lock in a bulk quote request to set up corporate billing rates.
            </p>
          </div>
        </div>

      </div>

      {/* 5. Interactive SLA Service Agreements Matrix */}
      <div className="bg-white rounded-3xl border border-gray-150 shadow-sm p-6 md:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-100 pb-5">
          <div className="space-y-1.5 text-left select-none">
            <span className="text-xs font-extrabold uppercase tracking-widest text-cyber-orange">Service Level Agreement</span>
            <h3 className="text-xl md:text-2xl font-extrabold text-cyber-navy font-sans">
              Choose Your Support & Delivery Tier
            </h3>
            <p className="text-xs text-gray-500 font-medium">
              We scale our teams, bandwidth, and turnarounds to perfectly sync with your active marketing calendar or catalog rush.
            </p>
          </div>

          {/* Interactive Tier Switcher Tabs */}
          <div className="flex bg-gray-50 p-1 rounded-xl border border-gray-100 overflow-x-auto shrink-0 md:max-w-md">
            {Object.keys(packages).map((key) => (
              <button
                key={key}
                onClick={() => setActiveTier(key as any)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                  activeTier === key
                    ? "bg-cyber-navy text-white shadow-sm"
                    : "text-gray-500 hover:text-cyber-navy hover:bg-gray-100"
                }`}
              >
                {packages[key as keyof typeof packages].title}
              </button>
            ))}
          </div>
        </div>

        {/* Display package benefits */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-gray-50/50 p-5 md:p-6 rounded-2xl border border-gray-100">
          
          <div className="md:col-span-4 space-y-3">
            <div className="inline-flex items-center space-x-1.5 text-xs text-cyber-orange font-bold font-mono">
              <Clock className="w-4 h-4 text-cyber-orange" />
              <span>{packages[activeTier].turnaround}</span>
            </div>
            <h4 className="text-lg font-black text-cyber-navy leading-tight font-sans">
              {packages[activeTier].title} Package
            </h4>
            <p className="text-[11px] text-gray-400 font-mono font-bold uppercase leading-snug">
              Support Desk: {packages[activeTier].support}
            </p>
            <p className="text-xs text-gray-500 leading-relaxed font-semibold">
              {packages[activeTier].bestFor}
            </p>
          </div>

          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
            {packages[activeTier].benefits.map((benefit, idx) => (
              <div key={idx} className="bg-white border border-gray-150 p-3.5 rounded-xl flex items-start space-x-3 shadow-2xs select-none">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-xs font-bold text-neutral-800 leading-tight">{benefit}</span>
              </div>
            ))}
          </div>

        </div>

        <div className="pt-2 text-center">
          <button 
            onClick={() => onGetQuote(calcServiceId)}
            className="inline-flex items-center space-x-2 text-xs font-black text-cyber-orange uppercase tracking-widest hover:underline cursor-pointer"
          >
            <span>Activate Tier for Corporate Billing</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
}
