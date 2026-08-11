import React, { useState } from 'react';
import { Phone, Mail, MapPin, Instagram, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: 'Wedding Photography',
    eventDate: '',
    location: '',
    budgetRange: 'Standard Package',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-6 md:px-12 space-y-16">
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-[#c5a880]">
          GET IN TOUCH
        </span>
        <h1 className="font-serif-luxury text-4xl sm:text-6xl text-white font-light leading-tight">
          LET'S TURN YOUR MOMENTS INTO MEMORIES.
        </h1>
        <p className="text-sm text-[#c0c0ca] leading-relaxed">
          We look forward to hearing about your event or vision. Fill in the form or reach us via WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Contact Info */}
        <div className="lg:col-span-5 space-y-8">
          <div className="glass-panel rounded-3xl p-8 border border-white/10 space-y-6">
            <h3 className="font-serif-luxury text-2xl text-white">
              STUDIO CONNECT
            </h3>

            <div className="space-y-4 text-xs text-[#c0c0ca]">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                <div>
                  <span className="block font-mono text-[10px] text-[#80808a] uppercase">Phone / Call</span>
                  <span>{siteConfig.contact.phone}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                <div>
                  <span className="block font-mono text-[10px] text-[#80808a] uppercase">Email Enquiries</span>
                  <span>{siteConfig.contact.email}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                <div>
                  <span className="block font-mono text-[10px] text-[#80808a] uppercase">Studio Address</span>
                  <span>{siteConfig.contact.studioAddress}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <span className="block font-mono text-[10px] text-[#80808a] uppercase">DIRECT WHATSAPP CHAT</span>
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] text-white font-medium text-xs uppercase tracking-wider hover:bg-[#20bd5a] transition-colors"
              >
                <MessageSquare className="w-4 h-4" /> CHAT ON WHATSAPP
              </a>
            </div>
          </div>

          {/* Interactive Map Placeholder */}
          <div className="rounded-3xl overflow-hidden border border-white/10 relative h-64 bg-[#121218] flex items-center justify-center text-center p-6">
            <div className="space-y-2">
              <MapPin className="w-8 h-8 text-[#c5a880] mx-auto animate-bounce" />
              <h4 className="font-serif-luxury text-xl text-white">FOTO BEE CREATIVE STUDIO</h4>
              <p className="text-xs text-[#a0a0ab]">Metro Junction, Skyline Towers, Bangalore</p>
              <span className="text-[10px] font-mono uppercase text-[#c5a880] tracking-widest block pt-2">
                [ VISITS BY PRIOR APPOINTMENT ONLY ]
              </span>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7">
          <div className="glass-panel rounded-3xl p-8 md:p-12 border border-white/10">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-serif-luxury text-2xl text-white mb-6">
                  SEND AN ENQUIRY
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#a0a0ab] mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Your Name"
                      className="w-full px-4 py-3 rounded-lg bg-[#161620] border border-white/10 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#a0a0ab] mb-1.5">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-lg bg-[#161620] border border-white/10 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#a0a0ab] mb-1.5">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-lg bg-[#161620] border border-white/10 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#a0a0ab] mb-1.5">Service Category</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-[#161620] border border-white/10 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                    >
                      <option value="Wedding Photography">Wedding Photography</option>
                      <option value="Pre-Wedding Photography">Pre-Wedding Photography</option>
                      <option value="Event Photography">Event Photography</option>
                      <option value="Fashion Photography">Fashion Photography</option>
                      <option value="Product Photography">Product Photography</option>
                      <option value="Corporate Photography">Corporate Photography</option>
                      <option value="Portrait Photography">Portrait Photography</option>
                      <option value="Baby / Maternity Photography">Baby / Maternity Photography</option>
                      <option value="Candid Photography">Candid Photography</option>
                      <option value="Cinematic Photography">Cinematic Photography</option>
                      <option value="Custom Photography Services">Custom Photography Services</option>
                      <option value="Traditional Photography">Traditional Photography</option>
                      <option value="Drone Photography">Drone Photography</option>
                      <option value="Street Photography">Street Photography</option>
                      <option value="Festival Photography">Festival Photography</option>
                      <option value="Travel Photography">Travel Photography</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#a0a0ab] mb-1.5">Message / Shoot Vision</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about dates, locations, or special requests..."
                    className="w-full px-4 py-3 rounded-lg bg-[#161620] border border-white/10 text-xs text-white focus:outline-none focus:border-[#c5a880] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full bg-[#c5a880] text-white font-semibold text-xs uppercase tracking-[0.2em] hover:bg-[#d4af37] transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? 'SENDING...' : 'SEND ENQUIRY'} <Send className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#c5a880] mx-auto" />
                <h3 className="font-serif-luxury text-3xl text-white">ENQUIRY RECEIVED</h3>
                <p className="text-xs text-[#a0a0ab] max-w-sm mx-auto">
                  Thank you. Your enquiry has been received. Foto Bee Photography will get back to you soon.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
