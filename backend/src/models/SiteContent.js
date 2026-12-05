import mongoose from 'mongoose';

const siteContentSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'primary', unique: true },
    brand: {
      name: { type: String, default: 'DIVINE INDIA HOMES' },
      shortName: { type: String, default: 'DIH' },
      tagline: { type: String, default: 'Interior Architecture & Project Management Consultancy' },
      motto: { type: String, default: 'Crafting Timeless Spaces with Precision & Soul' },
      logoUrl: { type: String, default: '' },
      signatureName: { type: String, default: 'Rajesh Sharma' },
      establishedYear: { type: String, default: '2014' },
    },
    hero: {
      titleLine1: { type: String, default: 'Inspired Spaces' },
      titleLine2: { type: String, default: 'Elevated Living' },
      description: { type: String, default: '' },
      ctaText: { type: String, default: 'Free Consultation' },
      ctaHref: { type: String, default: '/consultation' },
      pillars: [{ type: String }],
      slides: [
        {
          imageUrl: { type: String, required: true },
          caption: { type: String, default: '' },
        },
      ],
    },
    about: {
      subtitle: { type: String, default: 'About Us' },
      heading: { type: String, default: 'We’re committed to turning your vision into reality' },
      shortBrief: { type: String, default: '' },
      detailedDescription: { type: String, default: '' },
      imageUrl: { type: String, default: '' },
      stats: [
        {
          value: { type: Number, required: true },
          suffix: { type: String, default: '+' },
          label: { type: String, required: true },
        },
      ],
    },
    softairHighlight: {
      subtitle: { type: String, default: 'Softair — Interior Wing' },
      heading: { type: String, default: 'Bespoke Residential & Commercial Interiors' },
      description: { type: String, default: '' },
      features: [{ type: String }],
      imageUrl: { type: String, default: '' },
      ctaText: { type: String, default: 'Explore Interior (Softair)' },
    },
    pmcHighlight: {
      subtitle: { type: String, default: 'PMC Division' },
      heading: { type: String, default: 'Project Management Consultancy' },
      description: { type: String, default: '' },
      features: [{ type: String }],
      imageUrl: { type: String, default: '' },
      ctaText: { type: String, default: 'Explore PMC Services' },
    },
    executionSequence: [
      {
        stepNumber: { type: String, required: true },
        title: { type: String, required: true },
        description: { type: String, required: true },
        iconName: { type: String, default: 'compass' },
      },
    ],
    videoSection: {
      subtitle: { type: String, default: 'Studio Showcase' },
      heading: { type: String, default: 'Experience Our Craft in Motion' },
      description: { type: String, default: '' },
      thumbnailUrl: { type: String, default: '' },
      videoUrl: { type: String, default: '' },
      durationLabel: { type: String, default: '02:45 Walkthrough' },
    },
    interiorPage: {
      heroTitle: { type: String, default: 'Interior — Softair' },
      heroSubtitle: { type: String, default: 'Bespoke Interior Design & Turnkey Execution' },
      heroImageUrl: { type: String, default: '' },
      softairTitle: { type: String, default: 'Softair Design Philosophy' },
      softairSubtitle: { type: String, default: 'Softair by Divine India Homes' },
      softairDescription: { type: String, default: '' },
      softairImageUrl: { type: String, default: '' },
      aboutHeading: { type: String, default: 'Designing Spaces That Breathe Elegance' },
      aboutDescription: { type: String, default: '' },
      aboutHighlights: [{ type: String }],
      aboutImageUrl: { type: String, default: '' },
    },
    pmcPage: {
      heroTitle: { type: String, default: 'Project Management Consultancy' },
      heroSubtitle: { type: String, default: 'End-to-End Engineering, Cost Control & Site Governance' },
      heroImageUrl: { type: String, default: '' },
      overviewTitle: { type: String, default: 'Delivering Complex Builds On Time & On Budget' },
      overviewSubtitle: { type: String, default: 'PMC Expertise' },
      overviewDescription: { type: String, default: '' },
      overviewImageUrl: { type: String, default: '' },
      pillars: [
        {
          title: { type: String, required: true },
          description: { type: String, required: true },
        },
      ],
    },
    contact: {
      heading: { type: String, default: 'Start Your Project With Us' },
      subheading: { type: String, default: '' },
      phonePrimary: { type: String, default: '+91 98110 45678' },
      phoneSecondary: { type: String, default: '+91 11 4567 8900' },
      emailPrimary: { type: String, default: 'info@divineindiahomes.com' },
      emailSecondary: { type: String, default: 'pmc@divineindiahomes.com' },
      officeAddress: { type: String, default: 'DLF Phase IV, Sector 28, Gurugram, Delhi NCR 122009' },
      workingHours: { type: String, default: 'Mon – Sat: 09:30 AM – 06:30 PM' },
      socialLinks: {
        facebook: { type: String, default: '#' },
        instagram: { type: String, default: '#' },
        youtube: { type: String, default: '#' },
        linkedin: { type: String, default: '#' },
        whatsapp: { type: String, default: '#' },
      },
    },
    footer: {
      aboutShort: { type: String, default: '' },
      copyrightText: { type: String, default: '© 2026 Divine India Homes. All Rights Reserved.' },
    },
    seo: {
      defaultTitle: { type: String, default: 'Divine India Homes | Luxury Interior Design (Softair) & PMC' },
      defaultDescription: { type: String, default: '' },
      keywords: [{ type: String }],
      ogImageUrl: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

export default mongoose.models.SiteContent || mongoose.model('SiteContent', siteContentSchema);
