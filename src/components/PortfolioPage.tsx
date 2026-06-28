import React, { useState } from 'react';
import { LayoutGrid, Sliders, CheckCircle2, Download, Eye, Layers, ShieldCheck, ArrowRight, Zap, RefreshCw, Sparkles, Image as ImageIcon } from 'lucide-react';
import BeforeAfterSlider from './BeforeAfterSlider';

interface PortfolioItem {
  id: string;
  category: 'ecommerce' | 'jewelry' | 'fashion' | 'realestate' | 'automotive';
  categoryLabel: string;
  title: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  timeSpent: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Extreme';
  retouchSteps: string[];
  priceEst: string;
}

export default function PortfolioPage({ 
  onFreeTrial, 
  onGetQuote 
}: { 
  onFreeTrial: (serviceId: string) => void;
  onGetQuote: (serviceId: string) => void;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeLayout, setActiveLayout] = useState<'slider' | 'side-by-side'>('slider');
  const [downloadSuccessId, setDownloadSuccessId] = useState<string | null>(null);

  const portfolioItems: PortfolioItem[] = [
    {
      id: "shoe-item",
      category: "ecommerce",
      categoryLabel: "E-Commerce",
      title: "Commercial Athletic Red Footwear",
      description: "Dust and scratch removal, mesh outline isolation, micro-shadow reconstruction with natural diffuse soft shading, and exact sRGB color profile correction.",
      beforeImage: "/src/assets/images/shoe_before_1782071383270.jpg",
      afterImage: "/src/assets/images/shoe_after_1782071399251.jpg",
      timeSpent: "14 mins",
      difficulty: "Medium",
      retouchSteps: ["Clipping Path & Masking", "Dust Specks Removal", "Symmetric Balance Adjust", "Realistic Shadow Casting"],
      priceEst: "$0.25"
    },
    {
      id: "watch-item",
      category: "jewelry",
      categoryLabel: "Jewelry & Watches",
      title: "Luxury Steel Chronograph Timepiece",
      description: "Neutralization of sapphire crystal glare, smudge eradication, perfect steel link brush-polish, and watch hand highlight contrast boosting.",
      beforeImage: "/src/assets/images/watch_before_1782071415824.jpg",
      afterImage: "/src/assets/images/watch_after_1782071431536.jpg",
      timeSpent: "26 mins",
      difficulty: "Extreme",
      retouchSteps: ["Glass Reflection Controls", "Metallic Texture Buffing", "High-Pass Dial Sharpening", "Metal Polish Boost"],
      priceEst: "$0.35"
    },
    {
      id: "ring-item",
      category: "jewelry",
      categoryLabel: "Jewelry & Watches",
      title: "Premium Diamond Engagement Ring",
      description: "Macro jewelry retouching, prong alignment isolation, precious metal scratch reduction, and diamond sparkle facet enhancement.",
      beforeImage: "/src/assets/images/ring_before_1782066550327.jpg",
      afterImage: "/src/assets/images/ring_after_1782066567761.jpg",
      timeSpent: "22 mins",
      difficulty: "Hard",
      retouchSteps: ["Facet Sparkle Amplification", "Prong Alignment Correction", "Scratch Polish & Smoothing", "White Gold Color Tuning"],
      priceEst: "$0.30"
    },
    {
      id: "chair-item",
      category: "ecommerce",
      categoryLabel: "E-Commerce",
      title: "Designer Ergonomic Office Chair",
      description: "Intricate mesh grid outline isolation, complex background clutter extraction, color-cast correction, and custom shadow drop for web catalog cataloguing.",
      beforeImage: "/src/assets/images/chair_before_1782066586958.jpg",
      afterImage: "/src/assets/images/chair_after_178206604270.jpg", // wait, chair_after_1782066604270.jpg is the correct path from list
      timeSpent: "18 mins",
      difficulty: "Hard",
      retouchSteps: ["Intricate Mesh Transparency Masking", "Color Balance Adjustment", "Clean Alpha Extraction", "Ground Contact Shadow"],
      priceEst: "$0.25"
    },
    {
      id: "model-item",
      category: "fashion",
      categoryLabel: "Fashion & Beauty",
      title: "High-Fashion Editorial Model Retouch",
      description: "Advanced non-destructive frequency separation, skin tone balancing, natural pore texture retention, blemish correction, and makeup enhancement.",
      beforeImage: "/src/assets/images/model_before_1782066657168.jpg",
      afterImage: "/src/assets/images/model_after_1782066674213.jpg",
      timeSpent: "32 mins",
      difficulty: "Hard",
      retouchSteps: ["Frequency Separation skin work", "Blemish & Wrinkle Removal", "High-end Dodge & Burn", "Hair Strands Cleanup"],
      priceEst: "$0.60"
    },
    {
      id: "mannequin-item",
      category: "fashion",
      categoryLabel: "Fashion & Beauty",
      title: "Ghost Mannequin Apparel Jointing",
      description: "Combining separate neck, collar, and hem inserts into a hollow 3D drape clothing representation with natural folds preservation.",
      beforeImage: "/src/assets/images/mannequin_before_1782066692263.jpg",
      afterImage: "/src/assets/images/mannequin_after_1782066710598.jpg",
      timeSpent: "19 mins",
      difficulty: "Medium",
      retouchSteps: ["Neck & Sleeve Insert Compositing", "Wrinkle Minimization", "Apparel Symmetry Shaping", "Shadow Gap Creation"],
      priceEst: "$0.45"
    },
    {
      id: "room-item",
      category: "realestate",
      categoryLabel: "Real Estate & Interior",
      title: "Luxury Modern Living Room HDR",
      description: "Fusing multiple indoor exposures, window-view blending, blue hour lighting tone balancing, and halogen color cast neutralization.",
      beforeImage: "/src/assets/images/room_before_1782066728385.jpg",
      afterImage: "/src/assets/images/room_after_1782066746498.jpg",
      timeSpent: "15 mins",
      difficulty: "Medium",
      retouchSteps: ["Exposure Mask Blending", "Halogen Warm Cast Correction", "Window Glass Blending", "Lens Distortion Correction"],
      priceEst: "$0.50"
    },
    {
      id: "car-item",
      category: "automotive",
      categoryLabel: "Automotive & Objects",
      title: "Metallic Sport Coupe Retouching",
      description: "Reflection cancellation on metallic body paneling, tire shine, high-contrast wheel rims buffing, and high-frequency environment isolation.",
      beforeImage: "/src/assets/images/car_before_1782066623578.jpg",
      afterImage: "/src/assets/images/car_after_1782066638454.jpg",
      timeSpent: "24 mins",
      difficulty: "Hard",
      retouchSteps: ["Reflection Dampening", "Wheel Rims Glare Polish", "Background Blur Integration", "Metallic Coat Color grading"],
      priceEst: "$0.35"
    }
  ];

  const categories = [
    { id: 'all', name: 'Show All Works' },
    { id: 'ecommerce', name: '👟 E-Commerce' },
    { id: 'jewelry', name: '💎 Jewelry & Watches' },
    { id: 'fashion', name: '👗 Fashion & Beauty' },
    { id: 'realestate', name: '🏢 Real Estate' },
    { id: 'automotive', name: '🚗 Automotive' }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === selectedCategory);

  const handleDownloadSpecimen = (id: string) => {
    setDownloadSuccessId(id);
    setTimeout(() => {
      setDownloadSuccessId(null);
    }, 2500);
  };

  return (
    <div className="w-full space-y-10 animate-fade-in text-left">
      
      {/* 1. Header Box Section */}
      <div className="max-w-4xl mx-auto pt-4 select-none text-center">
        <div className="relative overflow-hidden bg-slate-50 border border-slate-200/60 rounded-3xl p-6 md:p-10 space-y-4 shadow-sm">
          <div className="absolute top-0 right-0 w-36 h-36 bg-cyber-orange/5 rounded-full blur-2xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-44 h-44 bg-cyber-blue/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <span className="text-xs font-black uppercase tracking-widest text-cyber-orange">Proof of Capabilities</span>
          <h2 className="relative text-3xl md:text-4xl font-extrabold font-sans text-cyber-navy tracking-tight z-10">
            Interactive <span className="text-cyber-orange">Retouching</span> Portfolio
          </h2>

          <div className="relative flex items-center justify-center space-x-4 max-w-xs mx-auto z-10">
            <div className="h-[1.5px] bg-gray-200 grow rounded-full opacity-60"></div>
            <div className="p-2 bg-white rounded-full border border-gray-150 text-gray-400 shadow-sm">
              <Sliders className="w-5 h-5 stroke-[2] text-cyber-orange" />
            </div>
            <div className="h-[1.5px] bg-gray-200 grow rounded-full opacity-60"></div>
          </div>

          <p className="relative text-gray-500 text-xs md:text-sm font-semibold max-w-2xl mx-auto leading-relaxed z-10">
            Slide, inspect, and evaluate our studio's absolute pixel precision. These actual production-grade specimens showcase complex transparency grids, jewelry facets, and micro skin textures.
          </p>
        </div>
      </div>

      {/* 2. Interactive Navigation Filter Panel */}
      <div className="bg-white rounded-2xl border border-gray-150 shadow-sm p-4 md:p-5 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Category filtering */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none w-full md:w-auto">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                selectedCategory === cat.id
                  ? "bg-cyber-navy text-white shadow-sm"
                  : "bg-gray-50 text-gray-500 hover:text-cyber-navy hover:bg-gray-100"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Layout Switcher */}
        <div className="flex items-center space-x-2 bg-gray-50 p-1 rounded-xl border border-gray-150 shrink-0">
          <button
            onClick={() => setActiveLayout('slider')}
            className={`px-3 py-1.5 rounded-lg text-xs font-extrabold flex items-center space-x-1.5 transition cursor-pointer ${
              activeLayout === 'slider' 
                ? "bg-white text-cyber-navy shadow-sm" 
                : "text-gray-400 hover:text-cyber-navy"
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Interactive Slider</span>
          </button>
          <button
            onClick={() => setActiveLayout('side-by-side')}
            className={`px-3 py-1.5 rounded-lg text-xs font-extrabold flex items-center space-x-1.5 transition cursor-pointer ${
              activeLayout === 'side-by-side' 
                ? "bg-white text-cyber-navy shadow-sm" 
                : "text-gray-400 hover:text-cyber-navy"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Side-by-Side</span>
          </button>
        </div>
      </div>

      {/* 3. Portfolio Grid/Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {filteredItems.map((item) => {
          return (
            <div 
              key={item.id}
              className="bg-white rounded-2xl border border-gray-150 shadow-sm hover:shadow-md hover:border-gray-200 transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Content Box */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                {/* Visual Before/After block */}
                <div className="relative rounded-xl overflow-hidden bg-gray-50 border border-gray-100">
                  {activeLayout === 'slider' ? (
                    <div className="relative">
                      <BeforeAfterSlider
                        beforeImage={item.beforeImage}
                        afterImage={item.afterImage}
                        beforeLabel="ORIGINAL CAMERA RAW"
                        afterLabel="CYBERONE PERFECTED"
                      />
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2 p-1">
                      <div className="space-y-1">
                        <span className="text-[10px] font-black text-gray-400 block uppercase tracking-wider text-center select-none">Original</span>
                        <div className="aspect-[4/3] rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                          <img src={item.beforeImage} alt="Before Retouch" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] font-black text-cyber-orange block uppercase tracking-wider text-center select-none">Completed</span>
                        <div className="aspect-[4/3] rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                          <img src={item.afterImage} alt="After Retouch" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Info and Tag */}
                <div className="flex items-center justify-between text-left select-none pt-1">
                  <div>
                    <h3 className="text-xs font-black text-cyber-navy font-sans tracking-wide">
                      {item.title}
                    </h3>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-cyber-orange">
                      {item.categoryLabel}
                    </span>
                  </div>
                  {activeLayout === 'slider' && (
                    <span className="text-[9px] text-gray-400 font-mono font-medium">
                      ↔ Drag slider handle to compare
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 4. Professional proof quality info block */}
      <div className="bg-[#030914] text-white rounded-3xl p-6 md:p-10 relative overflow-hidden text-center md:text-left">
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyber-orange/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-4">
            <span className="text-xs font-black uppercase tracking-widest text-cyber-orange flex items-center justify-center md:justify-start space-x-1.5">
              <Zap className="w-3.5 h-3.5 text-cyber-orange" />
              <span>Free Quality Evaluation</span>
            </span>
            <h3 className="text-2xl md:text-3xl font-black font-sans leading-tight">
              Test CyberOne with Your Own Raw Image Files
            </h3>
            <p className="text-xs md:text-sm text-gray-400 max-w-2xl leading-relaxed">
              Don't just trust our portfolio. Send us a trial specimen from your active collection with custom specifications. We will edit it for free, returned in high resolution within 2 hours. No card required.
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-3 justify-center">
            <button
              onClick={() => onFreeTrial('image-masking')}
              className="px-6 py-3 bg-cyber-orange hover:bg-cyber-orange-hover text-white text-xs font-bold rounded-xl uppercase tracking-widest transition transform hover:scale-[1.02] cursor-pointer"
            >
              Start Free Trial File
            </button>
            <button
              onClick={() => onGetQuote('image-masking')}
              className="px-6 py-3 bg-white/10 hover:bg-white/15 text-white border border-white/10 text-xs font-bold rounded-xl uppercase tracking-widest transition cursor-pointer"
            >
              Custom bulk invoice
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
