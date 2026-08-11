import React from 'react';
import { MessageSquare } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface WhatsAppButtonProps {
  onOpenEnquiry: () => void;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ onOpenEnquiry }) => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 select-none">
      {/* Floating Enquiry Badge Removed */}

      {/* Floating WhatsApp Button */}
      <a
        href={siteConfig.contact.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] text-white font-medium text-xs tracking-wider shadow-2xl hover:bg-[#20bd5a] hover:scale-105 transition-all duration-300 group"
        data-cursor="WHATSAPP"
      >
        <MessageSquare className="w-4 h-4 fill-current group-hover:rotate-12 transition-transform" />
        <span className="hidden sm:inline font-semibold uppercase text-[11px] tracking-wider">
          Chat With Us
        </span>
      </a>
    </div>
  );
};
