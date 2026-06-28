import React, { useState, useRef } from 'react';
import { X, Upload, CheckCircle2, Shield } from 'lucide-react';

interface FreeTrialModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export default function FreeTrialModal({ isOpen, onClose, defaultService = "image-masking" }: FreeTrialModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(defaultService);
  const [message, setMessage] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !file) return;
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 bg-neutral-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
      <div 
        className="bg-white rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl relative border border-gray-100 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-neutral-900 to-neutral-800 text-white flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold font-sans">Start Your Free Trial</h3>
            <p className="text-xs text-gray-300 mt-1">Get 1 complimentary image retouched by our master editors within 2 hours</p>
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
            <h4 className="text-2xl font-bold font-sans text-neutral-900">Request Received!</h4>
            <div className="space-y-2 text-sm text-neutral-600 max-w-sm">
              <p>Thank you <strong className="text-neutral-800">{name}</strong>. Your raw image <strong className="text-orange-500">{file?.name}</strong> has been successfully uploaded.</p>
              <p className="text-xs bg-orange-50 text-orange-850 p-3 rounded-lg border border-orange-100 mt-2 font-mono">
                Order ID: #CO-{(Math.random() * 100000).toFixed(0)}
              </p>
              <p className="mt-4">Our design team is already working on your file. We will email the retouched high-resolution result to <strong>{email}</strong> shortly.</p>
            </div>
            <button
              onClick={() => {
                setSubmitted(false);
                setName('');
                setEmail('');
                setFile(null);
                setMessage('');
                onClose();
              }}
              className="mt-6 px-6 py-2 bg-neutral-900 text-white text-sm font-semibold rounded-lg hover:bg-neutral-800 transition"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1">Your Name *</label>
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
                <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1">Your Email *</label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-sm px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 bg-gray-50/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1">Select Service *</label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full text-sm px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 bg-gray-50/50 cursor-pointer"
              >
                <option value="image-masking">Image Masking Services</option>
                <option value="background-removal">Background Removal Services</option>
                <option value="photo-retouching">Photo Retouching Services</option>
                <option value="beauty-retouching">Beauty Retouching Services</option>
                <option value="ghost-mannequin">Ghost Mannequin Services</option>
                <option value="real-estate">Real Estate Photo Editing</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1">Upload Raw Photo (Max 50MB) *</label>
              
              {/* Drag and Drop Container */}
              <div
                className={`border-2 border-dashed rounded-xl p-6 text-center transition-all ${
                  dragActive 
                    ? 'border-orange-500 bg-orange-50/40' 
                    : file 
                      ? 'border-emerald-500 bg-emerald-50/20' 
                      : 'border-gray-200 hover:border-orange-400 bg-gray-50/20'
                }`}
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  required
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />

                {file ? (
                  <div className="space-y-2">
                    <div className="inline-flex items-center justify-center p-2 bg-emerald-100 rounded-xl text-emerald-600 mb-1">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-semibold text-neutral-800">{file.name}</p>
                    <p className="text-xs text-gray-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    <button
                      type="button"
                      onClick={() => setFile(null)}
                      className="text-xs text-rose-500 hover:underline hover:text-rose-600 font-medium"
                    >
                      Remove and choose another
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="inline-flex items-center justify-center p-3 bg-neutral-100 rounded-xl text-gray-500 mb-1">
                      <Upload className="w-6 h-6 animate-pulse" />
                    </div>
                    <p className="text-sm font-medium text-neutral-800">
                      Drag and drop your image here, or{' '}
                      <button
                        type="button"
                        onClick={onButtonClick}
                        className="text-orange-500 font-semibold hover:underline"
                      >
                        browse files
                      </button>
                    </p>
                    <p className="text-xs text-gray-400">Supports RAW, PNG, JPG, PSD, TIFF formats</p>
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-1">Additional Edit Instructions (Optional)</label>
              <textarea
                placeholder="E.g., Please isolate hair precisely, keep soft skin tone, extract background to transparent png..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                className="w-full text-sm px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 bg-gray-50/50"
              />
            </div>

            <div className="flex items-center space-x-2 text-xs text-gray-400 bg-neutral-50 p-2.5 rounded-lg border border-gray-100">
              <Shield className="w-4 h-4 text-gray-500 shrink-0" />
              <span>We guarantee 100% security & confidentiality. Your raw/edited photos will never be publicly exposed or sold.</span>
            </div>

            <div className="pt-2 flex justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-200 hover:bg-gray-100 text-neutral-700 text-sm font-medium rounded-lg transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!file}
                className={`px-5 py-2 text-white text-sm font-semibold rounded-lg shadow-sm transition ${
                  file 
                    ? 'bg-orange-500 hover:bg-orange-600 cursor-pointer' 
                    : 'bg-gray-300 cursor-not-allowed'
                }`}
              >
                Submit Free Sample Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
