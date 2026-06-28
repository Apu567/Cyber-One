import React, { useState } from 'react';
import { X, CheckCircle2, DollarSign, HelpCircle, Users } from 'lucide-react';
import { services } from '../data';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export default function QuoteModal({ isOpen, onClose, defaultService = "image-masking" }: QuoteModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState(defaultService);
  const [imageCount, setImageCount] = useState(50);
  const [turnaround, setTurnaround] = useState('24h');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const currentService = services.find(s => s.id === selectedServiceId) || services[0];
  const unitPriceString = currentService.details[0]?.price.replace('$', '') || '0.50';
  const rawUnitPrice = parseFloat(unitPriceString);

  // Calculate discount rate based on volume
  // Up to 10 images: 0%
  // 11-50 images: 10%
  // 51-100 images: 20%
  // 101-500 images: 30%
  // 500+ images: 40%
  let discountPercent = 0;
  if (imageCount > 500) discountPercent = 40;
  else if (imageCount > 100) discountPercent = 30;
  else if (imageCount > 50) discountPercent = 20;
  else if (imageCount > 10) discountPercent = 10;

  // Turnaround multiplier
  let speedMultiplier = 1.0;
  if (turnaround === '12h') speedMultiplier = 1.3;
  if (turnaround === '24h') speedMultiplier = 1.1;
  if (turnaround === '7d') speedMultiplier = 0.9; // discount for relaxed schedule

  const finalUnitPrice = rawUnitPrice * speedMultiplier * (1 - discountPercent / 100);
  const totalCost = finalUnitPrice * imageCount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 bg-neutral-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
      <div 
        className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl relative border border-gray-100 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-[#0B1528] text-white flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold font-sans">Request a Quote</h3>
            <p className="text-xs text-blue-300 mt-1">Get custom enterprise rates with steep discount rules configured automatically.</p>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white hover:bg-neutral-700/50 p-2 rounded-full transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-10 flex flex-col items-center text-center space-y-4 overflow-y-auto">
            <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center border-2 border-emerald-100">
              <CheckCircle2 className="w-10 h-10 text-emerald-600" />
            </div>
            <h4 className="text-2xl font-bold font-sans text-neutral-900">Custom Quote Drafted!</h4>
            <div className="space-y-2 text-sm text-neutral-600 max-w-md">
              <p>Hi <strong className="text-neutral-800">{name}</strong>, we have calculated your wholesale rate sheet draft based on your requirements.</p>
              
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 my-4 font-mono text-left">
                <div className="flex justify-between border-b pb-2 mb-2 text-xs">
                  <span>Category</span>
                  <span className="font-semibold text-neutral-800">{currentService.name}</span>
                </div>
                <div className="flex justify-between text-xs py-1">
                  <span>Volume Selection</span>
                  <span className="font-semibold text-neutral-800">{imageCount} images</span>
                </div>
                <div className="flex justify-between text-xs py-1">
                  <span>Turnaround Window</span>
                  <span className="font-semibold text-neutral-800">{turnaround === '12h' ? 'Super Rush (12 Hours)' : turnaround === '24h' ? 'Standard Express (24 Hours)' : 'Economy Saver (7 days)'}</span>
                </div>
                <div className="flex justify-between text-xs py-1 text-emerald-600 font-semibold bg-emerald-50 px-1 rounded">
                  <span>Volume Discount ({discountPercent}%)</span>
                  <span>- ${(rawUnitPrice * speedMultiplier * (discountPercent/100) * imageCount).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm pt-2 mt-2 border-t font-bold text-orange-600 text-base">
                  <span>Estimated Investment</span>
                  <span>${totalCost.toFixed(2)} USD</span>
                </div>
              </div>

              <p className="text-xs text-gray-500">We have sent a full official PDF Quotation and secure payment link to <strong>{email}</strong>.</p>
            </div>
            <button
              onClick={() => {
                setSubmitted(false);
                setName('');
                setEmail('');
                onClose();
              }}
              className="mt-6 px-6 py-2 bg-neutral-900 text-white text-sm font-semibold rounded-lg hover:bg-neutral-800 transition"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1">
            
            {/* Left Column - Form Inputs */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-neutral-900 border-b pb-1">1. Company Details</h4>
              <div>
                <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full text-sm px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 bg-gray-50/50"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1">Company Email *</label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-sm px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 bg-gray-50/50"
                />
              </div>

              <h4 className="text-sm font-bold text-neutral-900 border-b pb-1 pt-2">2. Editing Category</h4>
              <div>
                <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1">Main Service *</label>
                <select
                  value={selectedServiceId}
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  className="w-full text-sm px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 bg-gray-50/50 cursor-pointer"
                >
                  {services.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1">Desired Turnaround *</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { val: '12h', label: '12 Hours (Rush)' },
                    { val: '24h', label: '24 Hours (Std)' },
                    { val: '7d', label: '7 Days (Economy)' },
                  ].map(opt => (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => setTurnaround(opt.val)}
                      className={`text-xs p-2 rounded-lg border font-medium transition ${
                        turnaround === opt.val
                          ? 'border-orange-500 bg-orange-50 text-orange-600'
                          : 'border-gray-250 bg-white text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Volume, Discounts & Live Calculator */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-neutral-900 border-b pb-1">3. Volume & Discount Rules</h4>
              
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-semibold text-neutral-700 uppercase tracking-wider">Number of Images</label>
                  <span className="text-sm font-bold text-orange-500 bg-orange-50 px-2 py-0.5 rounded border border-orange-100">
                    {imageCount} Images
                  </span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="1000"
                  step="5"
                  value={imageCount}
                  onChange={(e) => setImageCount(parseInt(e.target.value))}
                  className="w-full accent-orange-500 cursor-pointer h-2 bg-gray-200 rounded-lg"
                />
                
                {/* Volume discount helper tags */}
                <div className="grid grid-cols-5 text-[10px] text-gray-400 mt-1.5 font-semibold text-center border-t pt-1">
                  <span className={imageCount <= 10 ? 'text-orange-600 font-bold' : ''}>1-10 (0%)</span>
                  <span className={imageCount > 10 && imageCount <= 50 ? 'text-orange-600 font-bold' : ''}>11-50 (10%)</span>
                  <span className={imageCount > 50 && imageCount <= 100 ? 'text-orange-600 font-bold' : ''}>51-100 (20%)</span>
                  <span className={imageCount > 100 && imageCount <= 500 ? 'text-orange-600 font-bold' : ''}>101-500 (30%)</span>
                  <span className={imageCount > 500 ? 'text-orange-600 font-bold' : ''}>500+ (40%)</span>
                </div>
              </div>

              {/* Dynamic Quote Receipt Panel */}
              <div className="bg-[#0B1528] rounded-xl p-4 text-white space-y-2.5 shadow-md flex flex-col justify-between">
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">Direct Estimate Sheet</span>
                
                <div className="text-xs space-y-1.5 font-mono">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Class Base Cost:</span>
                    <span>${rawUnitPrice.toFixed(2)}/img</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Schedule Multiplier:</span>
                    <span>x{speedMultiplier.toFixed(1)}</span>
                  </div>
                  <div className="flex justify-between text-emerald-400 font-bold">
                    <span>Volume Discount Saved:</span>
                    <span>-{discountPercent}%</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-700 pt-1.5 font-semibold">
                    <span className="text-gray-400">Final Unit Price:</span>
                    <span className="text-emerald-400">${finalUnitPrice.toFixed(2)}/img</span>
                  </div>
                </div>

                <div className="border-t border-dashed border-slate-700/65 pt-2.5 flex justify-between items-end">
                  <span className="text-xs text-slate-400 font-semibold uppercase">Total Sum:</span>
                  <div className="text-right">
                    <span className="text-xl font-bold font-sans text-orange-400">${totalCost.toFixed(2)}</span>
                    <span className="text-[10px] text-slate-400 uppercase block font-semibold">USD Net Cost</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 border border-gray-200 hover:bg-gray-100 text-neutral-700 text-sm font-medium rounded-lg transition"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-lg shadow-sm transition cursor-pointer"
                >
                  Generate & Send Quote
                </button>
              </div>
            </div>

          </form>
        )}
      </div>
    </div>
  );
}
