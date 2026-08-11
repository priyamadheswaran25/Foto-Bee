import React, { useState } from 'react';
import { X, Send, CheckCircle2, PhoneCall, Mail, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { siteConfig } from '../data/siteConfig';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  defaultService = '',
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: defaultService || 'Wedding Photography',
    eventDate: '',
    location: '',
    budgetRange: 'Standard Package',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const servicesList = [
    'Wedding Photography',
    'Pre-Wedding Photography',
    'Event Photography',
    'Fashion Photography',
    'Product Photography',
    'Corporate Photography',
    'Portrait Photography',
    'Baby / Maternity Photography',
    'Candid Photography',
    'Cinematic Photography',
    'Custom Photography Services',
    'Traditional Photography',
    'Drone Photography',
    'Street Photography',
    'Festival Photography',
    'Travel Photography',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      setErrorMsg('Please fill in your name, email, and phone number.');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    // Simulate clean submission handling
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      service: 'Wedding Photography',
      eventDate: '',
      location: '',
      budgetRange: 'Standard Package',
      message: '',
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 md:p-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative bg-[#121218] border border-white/10 rounded-2xl max-w-2xl w-full p-6 md:p-10 text-white shadow-2xl overflow-hidden my-8"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-black/5 hover:bg-[#c5a880] hover:text-white flex items-center justify-center text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {!submitted ? (
            <div>
              <div className="mb-8">
                <span className="text-[10px] uppercase tracking-[0.4em] text-[#c5a880] font-mono">
                  FOTO BEE BOOKING PORTAL
                </span>
                <h2 className="font-serif-luxury text-3xl md:text-4xl text-white mt-1 font-light">
                  LET'S CREATE SOMETHING TIMELESS.
                </h2>
                <p className="text-xs text-[#a0a0ab] mt-2">
                  Have a story worth capturing? Tell us about your vision.
                </p>
              </div>

              {errorMsg && (
                <div className="mb-6 p-3 rounded-lg bg-red-900/30 border border-red-500/40 text-red-200 text-xs">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#a0a0ab] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Eleanor Vance"
                      className="w-full px-4 py-3 rounded-lg bg-[#161620] border border-white/10 text-xs text-white focus:outline-none focus:border-[#c5a880] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#a0a0ab] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="eleanor@example.com"
                      className="w-full px-4 py-3 rounded-lg bg-[#161620] border border-white/10 text-xs text-white focus:outline-none focus:border-[#c5a880] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#a0a0ab] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-lg bg-[#161620] border border-white/10 text-xs text-white focus:outline-none focus:border-[#c5a880] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#a0a0ab] mb-1.5">
                      Photography Service
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-[#161620] border border-white/10 text-xs text-white focus:outline-none focus:border-[#c5a880] transition-colors"
                    >
                      {servicesList.map((srv) => (
                        <option key={srv} value={srv} className="bg-[#121218]">
                          {srv}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#a0a0ab] mb-1.5">
                      Event Date / Timeline
                    </label>
                    <input
                      type="date"
                      value={formData.eventDate}
                      onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-[#161620] border border-white/10 text-xs text-white focus:outline-none focus:border-[#c5a880] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#a0a0ab] mb-1.5">
                      Event Location / City
                    </label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="e.g. Udaipur, Goa, or Studio"
                      className="w-full px-4 py-3 rounded-lg bg-[#161620] border border-white/10 text-xs text-white focus:outline-none focus:border-[#c5a880] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#a0a0ab] mb-1.5">
                    Budget Range Preference
                  </label>
                  <select
                    value={formData.budgetRange}
                    onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-[#161620] border border-white/10 text-xs text-white focus:outline-none focus:border-[#c5a880] transition-colors"
                  >
                    <option value="Essential Package">Essential Package (Intimate Shoot)</option>
                    <option value="Standard Package">Standard Package (Full Event)</option>
                    <option value="Premium Package">Premium Package (Luxury Full Production)</option>
                    <option value="Custom Quote">Custom Destination / Multi-Day Assignment</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#a0a0ab] mb-1.5">
                    Your Message / Story Brief
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about the vibe, schedule, or specific ideas you'd like us to focus on..."
                    className="w-full px-4 py-3 rounded-lg bg-[#161620] border border-white/10 text-xs text-white focus:outline-none focus:border-[#c5a880] transition-colors resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-full bg-[#c5a880] text-white font-semibold text-xs uppercase tracking-[0.2em] hover:bg-[#d4af37] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#c5a880]/20"
                  >
                    {isSubmitting ? (
                      'SENDING ENQUIRY...'
                    ) : (
                      <>
                        SEND ENQUIRY <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="py-12 text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-[#c5a880]/20 text-[#c5a880] flex items-center justify-center mx-auto border border-[#c5a880]/40">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h3 className="font-serif-luxury text-3xl text-white">
                  THANK YOU FOR REACHING OUT
                </h3>
                <p className="text-xs text-[#a0a0ab] mt-3 max-w-md mx-auto leading-relaxed">
                  Thank you. Your enquiry has been received. Foto Bee Photography will get back to you soon with a custom proposal and moodboard.
                </p>
              </div>

              <div className="pt-4">
                <button
                  onClick={handleReset}
                  className="px-8 py-3 rounded-full bg-black/10 text-white text-xs uppercase tracking-widest hover:bg-black/20 transition-colors"
                >
                  Close Portal
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
