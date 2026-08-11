import { PackageItem } from '../types';

export const packagesData: PackageItem[] = [
  {
    id: "essential",
    name: "ESSENTIAL",
    tagline: "For intimate sessions and smaller occasions.",
    isPopular: false,
    description: "Designed for micro-weddings, intimate engagement sessions, portrait portfolios, or single-tier corporate shoots.",
    coverage: "Up to 4 Hours Continuous Coverage",
    deliverables: [
      "150+ Professionally Retouched High-Res Photos",
      "Private Password-Protected Digital Gallery",
      "Full Personal Print & Online Usage Rights",
      "2-Week Fast Delivery Turnaround"
    ],
    features: [
      "1 Senior Lead Photographer",
      "High-Resolution Color & Exposure Grading",
      "Web & Mobile Optimized Gallery Download",
      "Pre-Shoot Concept Consultation"
    ],
    idealFor: "Intimate gatherings, single-day events, portrait branding & pre-wedding shoots.",
    priceNote: "Custom Quote"
  },
  {
    id: "standard",
    name: "STANDARD",
    tagline: "For complete event and celebration coverage.",
    isPopular: true,
    description: "Our most requested package for multi-ceremony weddings, full-day corporate galas, and complete brand lookbooks.",
    coverage: "Up to 8 Hours Comprehensive Coverage",
    deliverables: [
      "350+ Master Color-Graded High-Res Photos",
      "Teaser Highlights Set Delivered in 48 Hours",
      "Online Cloud Storage for 1 Full Year",
      "Premium Printed Leather Keepsake Album (30 Pages)"
    ],
    features: [
      "2 Senior Photographers (Lead + Candid Specialist)",
      "Drone Aerial Photography (Location Permitting)",
      "Advanced Skin & Lighting Retouching",
      "Pre-Event On-Site Walkthrough & Lighting Plan"
    ],
    idealFor: "Weddings, full-day fashion shoots, and major corporate events.",
    priceNote: "Custom Quote"
  },
  {
    id: "premium",
    name: "PREMIUM",
    tagline: "For luxury full-day photography experiences.",
    isPopular: false,
    description: "The ultimate uncompromised photography production featuring dual senior leads, cinematic colorists, and fine-art albums.",
    coverage: "Full Day Unrestricted Coverage (Up to 14 Hours)",
    deliverables: [
      "600+ Fully Retouched Master Images",
      "Same-Day Press/Social Media Highlight Reel (25 Images)",
      "Two Handcrafted Italian Leather Flush Mount Albums",
      "High-Resolution RAW Master Drive Archive"
    ],
    features: [
      "3 Photographers (2 Leads + 1 Candid Drone Specialist)",
      "Dedicated On-Site Production Manager",
      "Hollywood-Style Cinematic Color LUT Grading",
      "Complimentary Pre-Wedding or Portrait Session"
    ],
    idealFor: "Destination luxury weddings, multi-day celebrations, and major commercial campaigns.",
    priceNote: "Custom Quote"
  },
  {
    id: "custom",
    name: "CUSTOM",
    tagline: "For personalized photography requirements.",
    isPopular: false,
    description: "Tailor-made for international travel assignments, multi-city brand tours, architectural projects, or bespoke art direction.",
    coverage: "Bespoke Multi-Day & Location Schedule",
    deliverables: [
      "Tailored Image Volume & Delivery Schedules",
      "Custom Commercial Usage & Broadcast Licensing",
      "Dedicated Cloud Infrastructure & Archival Access",
      "Fine-Art Museum Quality Canvas & Gallery Prints"
    ],
    features: [
      "Custom Creative Crew Sizing",
      "Worldwide Travel Logistics Handling",
      "Specialized Underwater / Aerial / Macro Rigs",
      "Direct Creative Director Consultation"
    ],
    idealFor: "International clients, multi-destination weddings, and specialized commercial briefs.",
    priceNote: "Custom Quote"
  }
];
