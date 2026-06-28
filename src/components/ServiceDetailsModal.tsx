import React from 'react';
import { X, Check, HelpCircle, FileText, Cpu, Eye, Sparkles } from 'lucide-react';
import { Service } from '../types';

interface ServiceDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: Service | null;
}

export default function ServiceDetailsModal({ isOpen, onClose, service }: ServiceDetailsModalProps) {
  if (!isOpen || !service) return null;

  return (
    <div className="fixed inset-0 bg-neutral-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
      <div 
        className="bg-white rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl relative border border-gray-100 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-[#0F1C3F] to-[#16275C] text-white flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold font-sans">{service.name} Overview</h3>
            <p className="text-xs text-blue-200 mt-1">Starting from <span className="text-orange-400 font-bold">{service.basePrice}</span> • Bulk discounts up to <span className="text-teal-400 font-bold">40%</span></p>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white hover:bg-neutral-700/50 p-2 rounded-full transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 overflow-y-auto">
          {/* Subheader summary stats */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="bg-gray-50 border border-gray-100 p-3 rounded-xl">
              <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold block">Starts from</span>
              <span className="text-lg font-bold text-orange-500 font-sans block mt-0.5">{service.basePrice}</span>
            </div>
            <div className="bg-gray-50 border border-gray-100 p-3 rounded-xl">
              <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold block">Capacity</span>
              <span className="text-lg font-bold text-teal-600 font-sans block mt-0.5">{service.delivery} img/day</span>
            </div>
            <div className="bg-gray-50 border border-gray-100 p-3 rounded-xl">
              <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold block">Bulk Saving</span>
              <span className="text-lg font-bold text-indigo-600 font-sans block mt-0.5">Upto {service.discount}</span>
            </div>
          </div>

          {/* Description list */}
          <div>
            <h4 className="text-xs font-bold text-neutral-800 uppercase tracking-wider mb-2 flex items-center">
              <Sparkles className="w-4 h-4 text-orange-500 mr-1.5" /> Service Checklist & Sub-categories
            </h4>
            <div className="bg-gray-50 border border-gray-100 rounded-xl divide-y divide-gray-100 overflow-hidden">
              {service.details.map((item, index) => (
                <div key={index} className="px-4 py-3 flex justify-between items-center hover:bg-gray-100/40 transition">
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-orange-500 shrink-0" />
                    <span className="text-sm font-medium text-neutral-800">{item.label}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-400 italic bg-white border border-gray-200 px-1.5 py-0.5 rounded font-mono">{item.afterLabel}</span>
                    <span className="text-xs font-bold text-orange-600 font-mono bg-orange-50 px-2 py-0.5 rounded border border-orange-100">{item.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Handled categories and software */}
          <div className="grid grid-cols-2 gap-4 pt-1">
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-neutral-800 uppercase tracking-wider flex items-center">
                <FileText className="w-4 h-4 text-orange-500 mr-1.5" /> Supported Formats
              </h4>
              <ul className="text-xs space-y-1 text-neutral-600 bg-gray-50 border border-gray-100 rounded-xl p-3 font-mono">
                <li>• Adobe Photoshop (.PSD)</li>
                <li>• RAW Camerashots (.CR2, .NEF)</li>
                <li>• TIFF / PNG transparent</li>
                <li>• High-resolution JPEG / WebP</li>
              </ul>
            </div>
            
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-neutral-800 uppercase tracking-wider flex items-center">
                <Cpu className="w-4 h-4 text-orange-500 mr-1.5" /> Software & Pipeline
              </h4>
              <ul className="text-xs space-y-1 text-neutral-600 bg-gray-50 border border-gray-100 rounded-xl p-3 font-mono">
                <li>• Hand-drawn pen tool paths</li>
                <li>• Hasselblad / Leica profile matching</li>
                <li>• Adobe Photoshop 2026 Engine</li>
                <li>• Double QC manual oversight</li>
              </ul>
            </div>
          </div>

          <div className="p-3 bg-neutral-55 border border-gray-150 rounded-xl text-xs text-neutral-600 flex items-center space-x-2">
            <Eye className="w-4 h-4 text-orange-500 shrink-0" />
            <span>Need a custom mock trial edit or complex volumetric project evaluation? Get in touch with our live support.</span>
          </div>

          {/* Actions */}
          <div className="pt-2 flex justify-end space-x-3 border-t">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-200 hover:bg-gray-100 text-neutral-700 text-sm font-medium rounded-lg transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
