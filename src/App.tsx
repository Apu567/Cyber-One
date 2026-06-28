import React, { useState } from 'react';
import { Camera, Mail, Phone, MapPin, ArrowUp, Send, CheckCircle2, Award, Clock, ShieldCheck, Headphones, Layers, Image as ImageIcon, Sparkles, Heart, Shirt, Home as HomeIcon, ArrowRight } from 'lucide-react';
import Navbar from './components/Navbar';

const serviceIconMap: Record<string, any> = {
  Layers: Layers,
  Image: ImageIcon,
  Sparkles: Sparkles,
  Smile: Heart,
  UserCheck: Shirt,
  Home: HomeIcon,
};
import ServiceCard from './components/ServiceCard';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import FreeTrialModal from './components/FreeTrialModal';
import QuoteModal from './components/QuoteModal';
import ServiceDetailsModal from './components/ServiceDetailsModal';
import BlogPage from './components/BlogPage';
import ContactPage from './components/ContactPage';
import ServicesPage from './components/ServicesPage';
import PortfolioPage from './components/PortfolioPage';
import { services, features } from './data';
import { Service } from './types';

const iconMap: Record<string, any> = {
  Award: Award,
  Clock: Clock,
  ShieldCheck: ShieldCheck,
  Headphones: Headphones,
};

export default function App() {
  const [trialOpen, setTrialOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string>("image-masking");
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Core navigation page routing state
  const [currentTab, setCurrentTab] = useState<'home' | 'blog' | 'contact' | 'services' | 'portfolio'>('home');

  // Selected product comparison active tab index
  const [activeProductIdx, setActiveProductIdx] = useState(0);

  const productEditsList = [
    {
      id: "shoe",
      title: "E-Commerce Athletic Red Shoe",
      description: "Dust and scratch removal, background isolation, micro-shadow reconstruction with realistic depth, and complete color profile correction.",
      beforeImage: "/src/assets/images/shoe_before_1782071383270.jpg",
      afterImage: "/src/assets/images/shoe_after_1782071399251.jpg",
      tags: ["Background Isolation", "Smart Shadow Creation", "Dust Removal", "Color Saturation Tuning"],
      price: "25¢"
    },
    {
      id: "watch",
      title: "Luxury Steel Chronograph Watch",
      description: "Sapphire glass glare neutralization, smudge/dust eradication, perfect metallic link polish, and luminous watch face enhancement.",
      beforeImage: "/src/assets/images/watch_before_1782071415824.jpg",
      afterImage: "/src/assets/images/watch_after_1782071431536.jpg",
      tags: ["Metal Buff & Polish", "Micro Dust Extraction", "Reflection Control", "Dial Contrast Boost"],
      price: "35¢"
    },
    {
      id: "ring",
      title: "Premium Diamond Engagement Ring",
      description: "Macro jewelry retouching, prong alignment isolation, metal scratch reduction, and diamond sparkling fire enhancement.",
      beforeImage: "/src/assets/images/ring_before_1782066550327.jpg",
      afterImage: "/src/assets/images/ring_after_1782066567761.jpg",
      tags: ["Stone Color Balance", "Facet Sparkle Polish", "Symmetry Polish", "Metal Shine Repair"],
      price: "30¢"
    },
    {
      id: "chair",
      title: "Designer Ergonomic Office Chair",
      description: "Mesh grid structure isolation, background clutter extraction, color-cast correction, and custom shadow drop for catalogue integration.",
      beforeImage: "/src/assets/images/chair_before_1782066586958.jpg",
      afterImage: "/src/assets/images/chair_after_1782066604270.jpg",
      tags: ["Background Erase", "Complex Path Masking", "Chromatic Fix", "Natural Shadowing"],
      price: "25¢"
    }
  ];

  // States for footer contact form
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);

  const triggerFreeTrial = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setTrialOpen(true);
  };

  const triggerQuote = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setQuoteOpen(true);
  };

  const triggerViewDetails = (service: Service) => {
    setSelectedService(service);
    setDetailsOpen(true);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactEmail || !contactMessage) return;
    setContactSuccess(true);
    setTimeout(() => {
      setContactSuccess(false);
      setContactEmail('');
      setContactSubject('');
      setContactMessage('');
    }, 4500);
  };

  // Switch tab and auto scroll helper for links
  const navigateToTab = (tab: 'home' | 'blog' | 'contact' | 'services' | 'portfolio', elementId?: string) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (elementId) {
      setTimeout(() => {
        const element = document.getElementById(elementId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFEFE] text-neutral-800 flex flex-col font-sans antialiased selection:bg-cyber-orange selection:text-white">
      
      {/* 1. Header & Navigation */}
      <Navbar 
        onQuoteClick={() => triggerQuote("image-masking")} 
        onFreeTrialClick={() => triggerFreeTrial("image-masking")} 
        activeTab={currentTab}
        setActiveTab={(tab) => setCurrentTab(tab as any)}
      />

      {/* 2. Main Page Content Swapper */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16 w-full space-y-12 flex-1">
        
        {currentTab === 'blog' && (
          <BlogPage />
        )}

        {currentTab === 'contact' && (
          <ContactPage />
        )}

        {currentTab === 'services' && (
          <ServicesPage 
            onFreeTrial={triggerFreeTrial} 
            onGetQuote={triggerQuote} 
            onViewDetails={triggerViewDetails} 
          />
        )}

        {currentTab === 'portfolio' && (
          <PortfolioPage 
            onFreeTrial={triggerFreeTrial} 
            onGetQuote={triggerQuote} 
          />
        )}

        {currentTab === 'home' && (
          <div className="space-y-12">
            {/* Section Header styled with a premium background box behind it */}
            <div className="max-w-4xl mx-auto pt-4 translate-y-3 select-none">
              <div className="relative overflow-hidden bg-slate-50 border border-slate-200/60 rounded-3xl p-6 md:p-10 text-center space-y-4 shadow-sm animate-fade-in">
                {/* Soft decorative background circles inside the box */}
                <div className="absolute top-0 right-0 w-36 h-36 bg-cyber-orange/5 rounded-full blur-2xl pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-44 h-44 bg-cyber-blue/5 rounded-full blur-3xl pointer-events-none"></div>
                
                <h2 className="relative text-3xl md:text-4xl font-extrabold font-sans text-cyber-navy tracking-tight z-10">
                  Services Catalog & <span className="text-cyber-orange">Pricing</span>
                </h2>

                {/* Central Camera Icon with flanked lines */}
                <div className="relative flex items-center justify-center space-x-4 max-w-xs mx-auto z-10">
                  <div className="h-[1.5px] bg-gray-200 grow rounded-full opacity-60"></div>
                  <div className="p-2 bg-white rounded-full border border-gray-150 text-gray-400 shadow-sm">
                    <Camera className="w-5 h-5 stroke-[2] text-cyber-orange" />
                  </div>
                  <div className="h-[1.5px] bg-gray-200 grow rounded-full opacity-60"></div>
                </div>

                <p className="relative text-gray-500 text-xs md:text-sm font-semibold max-w-2xl mx-auto leading-relaxed z-10">
                  Professional commercial photo editing & retouching services. Absolute pixel precision, rapid turnaround, and highly flexible pricing models to support global brands.
                  <span className="block mt-2 font-black text-cyber-navy">
                    Start from just <span className="text-cyber-orange">25¢</span> per image. Free specimen trial included.
                  </span>
                </p>
              </div>
            </div>

            {/* 3. Trust Factors / High-Quality Highlights Section (Placed below Section Header, above Service Cards) */}
            <div className="pt-2 pb-6 select-none animate-fade-in">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-150 p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-neutral-800">
                {features.map((feature, idx) => {
                  const Icon = iconMap[feature.icon] || Award;
                  return (
                    <div 
                      key={idx} 
                      className="flex items-start space-x-4 p-2 rounded-xl hover:bg-gray-50/50 transition duration-200"
                    >
                      {/* Circular Icon background */}
                      <div className={`w-12 h-12 rounded-full border flex items-center justify-center shrink-0 shadow-sm ${feature.color}`}>
                        <Icon className="w-5 h-5 stroke-[2.5]" />
                      </div>

                      {/* Text Block */}
                      <div className="space-y-1">
                        <h3 className="font-bold text-neutral-900 text-sm tracking-wide font-sans">{feature.title}</h3>
                        <p className="text-gray-500 text-xs leading-relaxed font-semibold">{feature.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* E-Commerce Product Retouching Showcase */}
            <div className="bg-white rounded-3xl border border-gray-150 shadow-sm p-6 md:p-8 space-y-6 animate-fade-in">
              
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-100 pb-5">
                <div className="space-y-1.5 text-left select-none">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-cyber-orange">Live Retouching Showroom</span>
                  <h3 className="text-xl md:text-2xl font-extrabold text-cyber-navy font-sans">
                    Professional Product Edited Photos
                  </h3>
                  <p className="text-xs text-gray-500 font-medium max-w-xl">
                    Compare original camera captures side-by-side with our high-volume, professional retouched master copies using the drag handle.
                  </p>
                </div>
                
                {/* Interactive Showcase Tabs */}
                <div className="flex flex-wrap gap-1.5 bg-gray-50 p-1.5 rounded-xl border border-gray-100 overflow-x-auto shrink-0 md:max-w-md">
                  {productEditsList.map((prod, index) => (
                    <button
                      key={prod.id}
                      onClick={() => setActiveProductIdx(index)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all duration-200 whitespace-nowrap select-none ${
                        activeProductIdx === index
                          ? "bg-cyber-navy text-white shadow-sm"
                          : "text-gray-500 hover:text-cyber-navy hover:bg-gray-100"
                      }`}
                    >
                      {prod.id === "shoe" ? "👟 Footwear" : prod.id === "watch" ? "⌚ Watch" : prod.id === "ring" ? "💎 Jewelry" : "🪑 Office Chair"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-gray-50/50 p-4 md:p-6 rounded-2xl border border-gray-100">
                
                {/* Left: The BeforeAfterSlider */}
                <div className="lg:col-span-6 w-full relative">
                  <BeforeAfterSlider
                    beforeImage={productEditsList[activeProductIdx].beforeImage}
                    afterImage={productEditsList[activeProductIdx].afterImage}
                    beforeLabel="RAW CAMERA WORK"
                    afterLabel="CYBERONE RETOUCHED"
                  />
                  <div className="absolute -bottom-1 right-3 text-[10px] text-gray-400 font-mono mt-1 select-none">
                    ↔ Drag slider center to compare
                  </div>
                </div>

                {/* Right: Informative details */}
                <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 bg-cyber-orange/10 text-cyber-orange rounded-full select-none">
                        Showcase Case Study
                      </span>
                      <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 bg-cyber-navy/5 text-cyber-navy rounded-full font-mono select-none">
                        Starting at {productEditsList[activeProductIdx].price}
                      </span>
                    </div>
                    <h4 className="text-lg font-extrabold text-cyber-navy font-sans leading-tight">
                      {productEditsList[activeProductIdx].title}
                    </h4>
                    <p className="text-xs text-gray-650 leading-relaxed font-semibold">
                      {productEditsList[activeProductIdx].description}
                    </p>
                  </div>

                  {/* Tags bullet points */}
                  <div className="space-y-2.5">
                    <h5 className="text-[10px] font-extrabold text-gray-400 uppercase tracking-wider select-none">Applied Premium Retouch Edits:</h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left">
                      {productEditsList[activeProductIdx].tags.map((tag, tIdx) => (
                        <div key={tIdx} className="flex items-center space-x-2 text-xs text-neutral-750 font-bold select-none">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          <span>{tag}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3 pt-3 border-t border-gray-100">
                    <button
                      type="button"
                      onClick={() => triggerFreeTrial(productEditsList[activeProductIdx].id === "shoe" ? "image-masking" : productEditsList[activeProductIdx].id === "watch" ? "photo-retouching" : productEditsList[activeProductIdx].id === "ring" ? "image-masking" : "background-removal")}
                      className="px-5 py-2.5 bg-cyber-orange hover:bg-cyber-orange-hover text-white text-xs font-bold rounded-lg transition shadow-sm uppercase tracking-wider cursor-pointer transform hover:scale-[1.02] active:scale-[0.98]"
                    >
                      Test This Product Free
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerQuote(productEditsList[activeProductIdx].id === "shoe" ? "image-masking" : productEditsList[activeProductIdx].id === "watch" ? "photo-retouching" : productEditsList[activeProductIdx].id === "ring" ? "image-masking" : "background-removal")}
                      className="px-5 py-2.5 bg-cyber-navy hover:bg-cyber-slate text-white text-xs font-bold rounded-lg transition shadow-sm uppercase tracking-wider cursor-pointer transform hover:scale-[1.02]"
                    >
                      Get Bulk Quote
                    </button>
                  </div>

                </div>
              </div>

            </div>

            {/* 4. Display of 6 Service Class Cards */}
            <div className="space-y-8 pt-4">
              <div className="text-center max-w-2xl mx-auto space-y-2 select-none">
                <span className="text-xs font-extrabold uppercase tracking-widest text-cyber-orange">Explore Our Offerings</span>
                <h3 className="text-2xl md:text-3xl font-extrabold text-cyber-navy font-sans tracking-tight">Our Specialized Retouching Verticals</h3>
                <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                  Below you'll find our complete catalog of professional image processing and high-end retouching services.
                </p>
              </div>

              <div className="flex flex-col gap-9 pt-4">
                {services.map((item) => (
                  <ServiceCard
                    key={item.id}
                    service={item}
                    onFreeTrial={triggerFreeTrial}
                    onGetQuote={triggerQuote}
                    onViewDetails={triggerViewDetails}
                  />
                ))}
              </div>
            </div>

            {/* 5. Custom FAQ Mini Panel */}
            <div className="bg-gray-50 rounded-2xl p-6 md:p-8 border border-gray-150 mt-16 max-w-4xl mx-auto space-y-6">
              <div className="text-center space-y-1">
                <h3 className="text-lg font-bold text-neutral-900">Frequently Asked pricing Questions</h3>
                <p className="text-xs text-gray-500">Simple breakdowns of how bulk orders, payments and trials operate.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-medium">
                <div className="space-y-1.5 text-left">
                  <h4 className="text-sm font-semibold text-neutral-800">What files do you support?</h4>
                  <p className="text-xs text-gray-500 leading-relaxed font-semibold">We support all major professional file formats, including RAW formats, PSD, TIFF, PNG, and JPEG. You will receive back identical or requested output extension paths.</p>
                </div>
                <div className="space-y-1.5 text-left">
                  <h4 className="text-sm font-semibold text-neutral-800">How is bulk volume calculated?</h4>
                  <p className="text-xs text-gray-500 leading-relaxed font-semibold">Our smart quotation automatically configures up to 40% discount tables based directly on number of items uploaded. Open our quotation form or send support a project scope.</p>
                </div>
                <div className="space-y-1.5 text-left">
                  <h4 className="text-sm font-semibold text-neutral-800">Can I request a custom free trial?</h4>
                  <p className="text-xs text-gray-500 leading-relaxed font-semibold">Yes! Simply select "Free Trial" on any service class. Upload your specimen, enter instructions, and receive a completed sample proof in high quality.</p>
                </div>
                <div className="space-y-1.5 text-left">
                  <h4 className="text-sm font-semibold text-neutral-800">What is your turnaround windows?</h4>
                  <p className="text-xs text-gray-500 leading-relaxed font-semibold">Our baseline is 24 hours. Under active rush agreements, we can deliver inside 12 hours. Economy requests (7 days SLA) enjoy additional price rate breaks.</p>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* 6. Professional Premium Footer */}
      <footer className="bg-[#030914] text-white pt-16 pb-8 px-4 md:px-8 border-t border-gray-800/50 mt-auto text-left">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-gray-800/40">
          
          {/* Col 1: Brand & Bio */}
          <div className="md:col-span-4 space-y-4">
            <button onClick={() => navigateToTab('home')} className="text-xl font-bold tracking-tight text-white font-sans text-left cursor-pointer focus:outline-none">
              Cyber<span className="text-cyber-orange font-extrabold">One</span>
            </button>
            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              Global leaders in high-volume, professional digital photo editing, retouching, and commercial background isolation. Delivering absolute precision around the clock.
            </p>
            <div className="text-[11px] text-gray-500 font-mono">
              <p>© 2026 CyberOne Ltd. All rights reserved.</p>
              <p className="mt-1">Proudly supporting photography hubs worldwide.</p>
            </div>
          </div>

          {/* Col 2: Services Quick links */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-cyber-orange">Services</h4>
            <ul className="text-xs text-gray-400 space-y-2 font-medium">
              <li><button onClick={() => navigateToTab('services', 'vertical-image-masking')} className="hover:text-white transition cursor-pointer text-left focus:outline-none">Image Masking</button></li>
              <li><button onClick={() => navigateToTab('services', 'vertical-background-removal')} className="hover:text-white transition cursor-pointer text-left focus:outline-none">Background Removal</button></li>
              <li><button onClick={() => navigateToTab('services', 'vertical-photo-retouching')} className="hover:text-white transition cursor-pointer text-left focus:outline-none">Photo Retouching</button></li>
              <li><button onClick={() => navigateToTab('services', 'vertical-beauty-retouching')} className="hover:text-white transition cursor-pointer text-left focus:outline-none">Beauty Retouching</button></li>
              <li><button onClick={() => navigateToTab('services', 'vertical-ghost-mannequin')} className="hover:text-white transition cursor-pointer text-left focus:outline-none">Ghost Mannequin</button></li>
              <li><button onClick={() => navigateToTab('services', 'vertical-real-estate')} className="hover:text-white transition cursor-pointer text-left focus:outline-none">Real Estate Editing</button></li>
            </ul>
          </div>

          {/* Col 3: Company Sitemap */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-blue-400">Company</h4>
            <ul className="text-xs text-gray-400 space-y-2 font-medium">
              <li><button onClick={() => navigateToTab('home')} className="hover:text-white transition text-left cursor-pointer focus:outline-none">About Us</button></li>
              <li><button onClick={() => navigateToTab('portfolio')} className="hover:text-white transition text-left cursor-pointer focus:outline-none">Gallery Portfolio</button></li>
              <li><button onClick={() => navigateToTab('services')} className="hover:text-white transition text-left cursor-pointer focus:outline-none">Pricing Plans</button></li>
              <li><button onClick={() => navigateToTab('blog')} className="hover:text-white transition text-left font-bold text-cyber-orange cursor-pointer focus:outline-none">SLA Agreement & Blog</button></li>
              <li><button onClick={() => navigateToTab('home')} className="hover:text-white transition text-left cursor-pointer focus:outline-none">FAQ Help</button></li>
              <li><button onClick={() => navigateToTab('contact')} className="hover:text-white transition text-left cursor-pointer focus:outline-none">Contact Sales</button></li>
            </ul>
          </div>

          {/* Col 4: Reach Out quick letter */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-blue-400">Contact Support Desk</h4>
            
            {contactSuccess ? (
              <div className="bg-emerald-950/40 border border-emerald-850 p-3 rounded-lg text-emerald-300 text-xs flex items-center space-x-2 animate-fade-in">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Message delivered! Support will respond shortly.</span>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-2">
                <input
                  type="email"
                  required
                  placeholder="Your Email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full text-xs bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-orange-500 placeholder-gray-500"
                />
                <textarea
                  required
                  placeholder="Ask any custom volume rates or requirements..."
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  rows={2}
                  className="w-full text-xs bg-slate-900 border border-slate-800 rounded px-3 py-2 text-white focus:outline-none focus:ring-1 focus:ring-orange-500 placeholder-gray-500 resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-1.5 bg-cyber-orange hover:bg-cyber-orange-hover text-white text-[11px] font-bold rounded flex items-center justify-center space-x-1.5 uppercase tracking-wider cursor-pointer transition shadow transform hover:scale-[1.01]"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Ticket</span>
                </button>
              </form>
            )}

            <div className="space-y-1 text-[11px] text-gray-500 font-mono">
              <div className="flex items-center space-x-1.5">
                <MapPin className="w-3 h-3 text-gray-500 shrink-0" />
                <span>Mirpur 10, Dhaka 1216, Bangladesh</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Phone className="w-3 h-3 text-gray-500 shrink-0" />
                <span>+880 1999-88-4444</span>
              </div>
            </div>

          </div>

        </div>

        {/* Back to top row */}
        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row justify-between items-center text-[11px] text-gray-500 font-medium">
          <div className="flex space-x-4">
            <a href="#privacy" className="hover:underline">Privacy Policy</a>
            <span>•</span>
            <a href="#terms" className="hover:underline">Terms of Service</a>
            <span>•</span>
            <a href="#non-disclosure" className="hover:underline">NDA Guarantee</a>
          </div>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="mt-4 sm:mt-0 flex items-center space-x-1 hover:text-white transition-colors cursor-pointer focus:outline-none"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </footer>

      {/* 7. All interactive system modals overlays */}
      <FreeTrialModal
        isOpen={trialOpen}
        onClose={() => setTrialOpen(false)}
        defaultService={selectedServiceId}
      />

      <QuoteModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        defaultService={selectedServiceId}
      />

      <ServiceDetailsModal
        isOpen={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        service={selectedService}
      />

    </div>
  );
}
