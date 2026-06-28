import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, ShieldAlert, FileText, Calculator, HelpCircle, Check, Award, ArrowRight } from 'lucide-react';
import { services } from '../data';

export default function ContactPage() {
  // Contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceCategory, setServiceCategory] = useState('image-masking');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [ndaChecked, setNdaChecked] = useState(true);
  const [formSuccess, setFormSuccess] = useState(false);

  // Estimator State
  const [estService, setEstService] = useState('background-removal');
  const [estQuantity, setEstQuantity] = useState(250);
  const [estIncludeTrial, setEstIncludeTrial] = useState(false);

  // Estimator Pricing Logic
  const getBaseRate = (serviceId: string): number => {
    switch (serviceId) {
      case 'background-removal': return 0.25;
      case 'image-masking': return 0.30;
      case 'photo-retouching': return 0.35;
      case 'beauty-retouching': return 0.60;
      case 'ghost-mannequin': return 0.45;
      case 'real-estate': return 0.50;
      default: return 0.30;
    }
  };

  const getDiscountPercentage = (qty: number): number => {
    if (qty < 100) return 0;
    if (qty < 500) return 10;
    if (qty < 1000) return 20;
    return 35; // 35% enterprise discount!
  };

  const calcPricing = () => {
    const base = getBaseRate(estService);
    const discountPct = getDiscountPercentage(estQuantity);
    const unitPrice = base * (1 - discountPct / 100);
    
    // Calculate total
    let total = estQuantity * unitPrice;
    if (estIncludeTrial && estQuantity > 0) {
      // Free first image
      total = (estQuantity - 1) * unitPrice;
    }

    return {
      baseRate: base.toFixed(2),
      discountPct,
      netRate: unitPrice.toFixed(3),
      totalEstimate: Math.max(0, total).toFixed(2)
    };
  };

  const { baseRate, discountPct, netRate, totalEstimate } = calcPricing();

  // Prefill contact form from Calculator estimates
  const applyCalculatorToForm = () => {
    const selectedServiceObj = services.find(s => s.id === estService);
    const serviceName = selectedServiceObj ? selectedServiceObj.name : 'Photo Editing';
    
    setServiceCategory(estService);
    setSubject(`Project Quote Request: ${estQuantity} images - ${serviceName}`);
    setMessage(
      `Hi CyberOne Team,\n\n` +
      `I would like to request an official custom invoice and timeline proposal for our project.\n` +
      `- Selected Service Scope: ${serviceName}\n` +
      `- Estimated Volume: ${estQuantity} items\n` +
      `- Estimated rate: $${netRate}/image\n` +
      `- Estimated Total Cost: $${totalEstimate}\n\n` +
      `Please let me know if we need to schedule a short screen-share or upload test specimens.`
    );
    
    // Smooth scroll to form
    const formElement = document.getElementById('contact-main-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setFormSuccess(true);
    setTimeout(() => {
      setFormSuccess(false);
      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
    }, 5000);
  };

  // FAQ Accordion State
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const faqs = [
    {
      q: "Do you sign a Non-Disclosure Agreement (NDA) for corporate work?",
      a: "Absolutely. We guarantee 100% data secrecy. We sign strict standard or custom corporate NDAs prior to any file transmission. Your images are hosted on high-security servers and automatically purged upon client approval."
    },
    {
      q: "What is your standard turnaround time for high-volume orders?",
      a: "Our typical delivery is 24 hours. For volume rushes, we offer express 12-hour turnarounds. We operate multiple production teams across overlapping global timezones to ensure constant 24/7/365 availability."
    },
    {
      q: "How does the free 1-image trial work?",
      a: "It is simple and free. You register your project, upload a test specimen image, and supply editing instructions. We process and return it in full high resolution as a testament of our pixel-perfect capabilities."
    },
    {
      q: "What payment methods do you accept for international invoices?",
      a: "We accept PayPal, Payoneer, direct international Bank Wire (USD, EUR, GBP accounts available), and major Credit Cards. Regular volume clients enjoy flexible weekly or bi-monthly corporate billing cycles."
    }
  ];

  return (
    <div className="w-full space-y-12 animate-fade-in pb-16">
      
      {/* 1. Header block */}
      <div className="max-w-4xl mx-auto pt-4 select-none">
        <div className="relative overflow-hidden bg-slate-50 border border-slate-200/60 rounded-3xl p-6 md:p-10 text-center space-y-4 shadow-sm">
          <div className="absolute top-0 right-0 w-36 h-36 bg-cyber-orange/5 rounded-full blur-2xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-44 h-44 bg-cyber-blue/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <span className="text-xs font-black uppercase tracking-widest text-cyber-orange">Secure Channel</span>
          <h2 className="relative text-3xl md:text-4xl font-extrabold font-sans text-cyber-navy tracking-tight z-10">
            Get in Touch with <span className="text-cyber-orange">CyberOne</span>
          </h2>

          <div className="relative flex items-center justify-center space-x-4 max-w-xs mx-auto z-10">
            <div className="h-[1.5px] bg-gray-200 grow rounded-full opacity-60"></div>
            <div className="p-2 bg-white rounded-full border border-gray-150 text-gray-400 shadow-sm">
              <Mail className="w-5 h-5 stroke-[2] text-cyber-orange" />
            </div>
            <div className="h-[1.5px] bg-gray-200 grow rounded-full opacity-60"></div>
          </div>

          <p className="relative text-gray-500 text-xs md:text-sm font-semibold max-w-2xl mx-auto leading-relaxed z-10">
            Do you have questions about bulk volume discounts, enterprise pipelines, custom deadlines, or continuous editing SLAs? Fill out the secure form below or run our live cost estimator.
          </p>
        </div>
      </div>

      {/* 2. Side-by-side Layout: Calculator & Contact Form */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Cost Estimator (Highly Interactive Widget) */}
        <div className="lg:col-span-5 bg-white border border-gray-150 shadow-sm rounded-3xl p-6 space-y-6">
          <div className="flex items-center space-x-2 pb-4 border-b border-gray-100">
            <Calculator className="w-5 h-5 text-cyber-orange" />
            <div className="text-left">
              <h3 className="text-sm font-extrabold text-cyber-navy uppercase tracking-wider">Live Pricing Estimator</h3>
              <p className="text-[10px] text-gray-400 font-bold">Calculate instant volume discount rates</p>
            </div>
          </div>

          {/* Calculator Inputs */}
          <div className="space-y-4 text-left">
            
            {/* Service Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-extrabold text-neutral-700">1. Select Service Category</label>
              <select
                value={estService}
                onChange={(e) => setEstService(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 text-xs font-bold rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-cyber-orange focus:bg-white"
              >
                <option value="background-removal">Background Removal ($0.25/img)</option>
                <option value="image-masking">Image Masking ($0.30/img)</option>
                <option value="photo-retouching">Photo Retouching ($0.35/img)</option>
                <option value="beauty-retouching">Beauty Retouching ($0.60/img)</option>
                <option value="ghost-mannequin">Ghost Mannequin ($0.45/img)</option>
                <option value="real-estate">Real Estate Editing ($0.50/img)</option>
              </select>
            </div>

            {/* Quantity Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <label className="font-extrabold text-neutral-700">2. Estimated Image Volume</label>
                <span className="font-mono font-black text-cyber-orange text-sm bg-orange-50 px-2.5 py-0.5 rounded-md border border-orange-100">
                  {estQuantity} images
                </span>
              </div>
              
              <input
                type="range"
                min="1"
                max="2500"
                step="10"
                value={estQuantity}
                onChange={(e) => setEstQuantity(Number(e.target.value))}
                className="w-full accent-cyber-orange h-1.5 bg-gray-150 rounded-lg cursor-pointer"
              />
              
              <div className="flex justify-between text-[9px] font-bold text-gray-400 font-mono">
                <span>1 img</span>
                <span>500 (20% off)</span>
                <span>1000+ (35% off!)</span>
                <span>2500 img</span>
              </div>
            </div>

            {/* Free Trial Specimen Switch */}
            <div className="flex items-center space-x-3 p-3 bg-slate-50/70 border border-slate-100 rounded-xl">
              <input
                type="checkbox"
                id="calcTrial"
                checked={estIncludeTrial}
                onChange={(e) => setEstIncludeTrial(e.target.checked)}
                className="w-4 h-4 accent-cyber-orange cursor-pointer"
              />
              <div className="text-left select-none">
                <label htmlFor="calcTrial" className="text-xs font-extrabold text-neutral-800 cursor-pointer block leading-tight">
                  Include 1-Image Free Specimen Trial
                </label>
                <span className="text-[10px] text-emerald-600 font-bold block">Subtracts 1 image cost automatically!</span>
              </div>
            </div>

          </div>

          {/* Calculator Results */}
          <div className="bg-cyber-navy text-white rounded-2xl p-5 space-y-4 text-left relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-cyber-orange/10 rounded-full blur-xl pointer-events-none"></div>

            <div className="space-y-2 text-xs font-medium border-b border-white/10 pb-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Base Service Rate:</span>
                <span className="font-bold font-mono">${baseRate} / img</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Volume Discount:</span>
                <span className="font-bold text-emerald-400 font-mono">-{discountPct}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Net Rate:</span>
                <span className="font-bold text-cyber-orange font-mono">${netRate} / img</span>
              </div>
            </div>

            <div className="flex justify-between items-center pt-1">
              <div>
                <span className="text-xs text-gray-400 block font-bold uppercase tracking-wider">Estimated Total</span>
                <span className="text-[10px] text-gray-500 italic block">SLA 2-24 hours worldwide</span>
              </div>
              <span className="text-2xl font-black font-sans text-white tracking-tight">
                ${totalEstimate}
              </span>
            </div>

            <button
              onClick={applyCalculatorToForm}
              className="w-full mt-2 py-2.5 bg-cyber-orange hover:bg-cyber-orange-hover text-white text-xs font-bold rounded-xl flex items-center justify-center space-x-1.5 uppercase tracking-wider transition-all duration-200 transform hover:scale-[1.02] cursor-pointer"
            >
              <span>Apply Scope to Contact Form</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Secure Client NDA block */}
          <div className="bg-amber-50/50 border border-amber-150/80 rounded-2xl p-4 text-left flex items-start space-x-3">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-neutral-800">NDA Data Security Standard</h4>
              <p className="text-[10px] text-gray-500 font-semibold leading-relaxed">
                We implement state-of-the-art secure digital workspaces. Your source captures, reference layers, and production output remain isolated. No content is ever repurposed or shared.
              </p>
            </div>
          </div>

        </div>

        {/* Right Column: Main Contact Form */}
        <div id="contact-main-form" className="lg:col-span-7 bg-white border border-gray-150 shadow-sm rounded-3xl p-6 md:p-8 space-y-6">
          <div className="flex items-center space-x-2 pb-4 border-b border-gray-100">
            <FileText className="w-5 h-5 text-cyber-orange" />
            <div className="text-left">
              <h3 className="text-sm font-extrabold text-cyber-navy uppercase tracking-wider">Secure Inquiry Sheet</h3>
              <p className="text-[10px] text-gray-400 font-bold">Standard turnaround under 12-24 hours</p>
            </div>
          </div>

          {formSuccess ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-3 animate-fade-in">
              <div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h4 className="text-base font-extrabold text-emerald-900">Message Transmitted Safely!</h4>
              <p className="text-xs text-gray-650 font-medium leading-relaxed max-w-md mx-auto">
                Thank you for contacting CyberOne Studio. A senior editing consultant has been assigned to your file and will respond within 2 hours with customized quotation options.
              </p>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-4 text-left">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-neutral-700">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g. Sarah Connor"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 text-xs font-semibold rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-cyber-orange focus:bg-white"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-neutral-700">Business Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="E.g. sarah@enterprise.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 text-xs font-semibold rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-cyber-orange focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Contact Phone */}
                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-neutral-700">Contact Number (Optional)</label>
                  <input
                    type="tel"
                    placeholder="E.g. +1 (555) 019-2834"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 text-xs font-semibold rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-cyber-orange focus:bg-white"
                  />
                </div>

                {/* Service Dropdown */}
                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold text-neutral-700">Required Service *</label>
                  <select
                    value={serviceCategory}
                    onChange={(e) => setServiceCategory(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 text-xs font-bold rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-cyber-orange focus:bg-white"
                  >
                    <option value="image-masking">Image Masking Services</option>
                    <option value="background-removal">Background Removal</option>
                    <option value="photo-retouching">Photo Retouching</option>
                    <option value="beauty-retouching">Beauty Retouching</option>
                    <option value="ghost-mannequin">Ghost Mannequin Jointing</option>
                    <option value="real-estate">Real Estate Enhancement</option>
                  </select>
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label className="text-xs font-extrabold text-neutral-700">Subject / Scope *</label>
                <input
                  type="text"
                  required
                  placeholder="E.g. Custom quotation for footwear visual catalog launch"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 text-xs font-semibold rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-cyber-orange focus:bg-white"
                />
              </div>

              {/* Message text */}
              <div className="space-y-1.5">
                <label className="text-xs font-extrabold text-neutral-700">Requirements or Project Instructions *</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Detail your cropping targets, resolution guides, shadow parameters, or raw color preferences..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 text-xs font-semibold rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-cyber-orange focus:bg-white resize-none"
                />
              </div>

              {/* NDA Checkbox */}
              <div className="flex items-start space-x-2.5 py-1">
                <input
                  type="checkbox"
                  required
                  id="formNda"
                  checked={ndaChecked}
                  onChange={(e) => setNdaChecked(e.target.checked)}
                  className="w-4 h-4 accent-cyber-orange cursor-pointer mt-0.5"
                />
                <label htmlFor="formNda" className="text-[10px] text-gray-500 font-semibold cursor-pointer leading-tight select-none">
                  Require standard mutual Non-Disclosure Agreement (NDA) guarantee prior to sharing source files.
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 bg-cyber-navy hover:bg-cyber-slate text-white text-xs font-bold rounded-xl flex items-center justify-center space-x-2 tracking-widest uppercase transition-all duration-200 transform hover:scale-[1.01] shadow cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Inquiry Sheet</span>
              </button>

            </form>
          )}
        </div>

      </div>

      {/* 3. Global Channels, Working Hours & Studio Locations Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 text-left">
        
        {/* Support Desk */}
        <div className="bg-white rounded-2xl border border-gray-150 p-5 flex items-start space-x-4">
          <div className="w-10 h-10 rounded-full bg-orange-50 border border-orange-200 text-cyber-orange flex items-center justify-center shrink-0">
            <Phone className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div className="space-y-1">
            <h4 className="text-xs font-extrabold text-neutral-900 uppercase tracking-wider">Hotline Desk</h4>
            <p className="text-sm font-black text-neutral-800">+880 1999-88-4444</p>
            <p className="text-[10px] text-gray-400 font-bold">24 Hours Global Service</p>
          </div>
        </div>

        {/* Global Email */}
        <div className="bg-white rounded-2xl border border-gray-150 p-5 flex items-start space-x-4">
          <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-200 text-cyber-blue flex items-center justify-center shrink-0">
            <Mail className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div className="space-y-1">
            <h4 className="text-xs font-extrabold text-neutral-900 uppercase tracking-wider">Secure Email</h4>
            <p className="text-sm font-black text-neutral-800">info@cyberone.com</p>
            <p className="text-[10px] text-gray-400 font-bold">Typical reply under 1 hour</p>
          </div>
        </div>

        {/* Location HQ */}
        <div className="bg-white rounded-2xl border border-gray-150 p-5 flex items-start space-x-4">
          <div className="w-10 h-10 rounded-full bg-indigo-50 border border-indigo-200 text-cyber-indigo flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div className="space-y-1">
            <h4 className="text-xs font-extrabold text-neutral-900 uppercase tracking-wider">Production Studio</h4>
            <p className="text-xs font-black text-neutral-800">Mirpur 10, Dhaka 1216</p>
            <p className="text-[10px] text-gray-400 font-bold">Bangladesh (Overlapping SLAs)</p>
          </div>
        </div>

      </div>

      {/* 4. Curated Contact FAQ Accordion Block */}
      <div className="max-w-4xl mx-auto px-4 mt-8">
        <div className="bg-slate-50 border border-slate-150 rounded-2xl p-6 space-y-6">
          <div className="text-center space-y-1 pb-2 border-b border-gray-200/60">
            <h3 className="text-sm font-extrabold uppercase tracking-widest text-cyber-orange">Frequently Asked SLA Questions</h3>
            <p className="text-xs text-gray-500 font-medium">Clear insights into how enterprise accounts are handled</p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div 
                  key={index}
                  className="bg-white rounded-xl border border-gray-150 p-3.5 transition duration-200 text-left"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full flex items-center justify-between text-xs font-bold text-neutral-800 focus:outline-none"
                  >
                    <span>{faq.q}</span>
                    <HelpCircle className={`w-4 h-4 transition duration-200 shrink-0 ${isOpen ? "text-cyber-orange rotate-180" : "text-gray-400"}`} />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-xs text-gray-500 leading-relaxed font-semibold border-t border-gray-50 pt-2.5 animate-fade-in">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
}
