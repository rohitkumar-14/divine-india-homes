import bcrypt from 'bcryptjs';
import AdminUser from '../models/AdminUser.js';
import SiteContent from '../models/SiteContent.js';
import Service from '../models/Service.js';
import Project from '../models/Project.js';
import TeamMember from '../models/TeamMember.js';
import Testimonial from '../models/Testimonial.js';
import GalleryShot from '../models/GalleryShot.js';

export const DEFAULT_SITE_CONTENT = {
  key: 'primary',
  brand: {
    name: 'DIVINE INDIA HOMES',
    shortName: 'DIH',
    tagline: 'Interior Architecture & Project Management Consultancy',
    motto: 'Crafting Timeless Spaces with Precision & Soul',
    logoUrl: '/images/logo-white.webp',
    signatureName: 'Rajesh Sharma',
    establishedYear: '2014',
  },
  hero: {
    titleLine1: 'Inspired Spaces',
    titleLine2: 'Elevated Living',
    description:
      'Divine India Homes unites Softair bespoke interiors and end-to-end Project Management Consultancy (PMC) to deliver spaces that feel inviting, functional, and built with timeless elegance.',
    ctaText: 'Free Consultation',
    ctaHref: '/consultation',
    pillars: [
      'Functional Space Planning',
      'Softair Bespoke Interiors',
      'End-to-End PMC Execution',
    ],
    slides: [
      {
        imageUrl: '/images/slider/1.webp',
        caption: 'Bespoke Luxury Living Spaces',
      },
      {
        imageUrl: '/images/slider/2.webp',
        caption: 'Architectural Precision & Turnkey PMC',
      },
    ],
  },
  about: {
    subtitle: 'About Us',
    heading: 'We’re committed to turning your vision into reality',
    shortBrief:
      'Founded in 2014, Divine India Homes is a multidisciplinary design and project delivery firm bridging luxury interior architecture (Softair) and rigorous Project Management Consultancy (PMC).',
    detailedDescription:
      'Whether it’s a private residence or a commercial landmark, our interior design and PMC services are tailored to bring your vision to life with style, transparent cost engineering, and precision.',
    imageUrl: '/images/misc/s1.webp',
    stats: [
      { value: 185, suffix: '+', label: 'Turnkey Projects Delivered' },
      { value: 420, suffix: '+', label: 'Satisfied Clients' },
      { value: 24, suffix: 'L+', label: 'Sq. Ft. Managed Under PMC' },
      { value: 12, suffix: '+', label: 'Years of Design & PMC Experience' },
    ],
  },
  softairHighlight: {
    subtitle: 'Softair — Interior Wing',
    heading: 'Bespoke Residential & Commercial Interiors',
    description:
      'Softair is the signature interior design arm of Divine India Homes. We craft refined residential and commercial environments combining bespoke furniture, tactile materials, lighting choreography, and photorealistic 3D visualization.',
    features: [
      'Residential & Villa Interior Architecture',
      'Modular Kitchens, Wardrobes & Custom Millwork',
      'Photorealistic 3D Renders & Walkthroughs',
      'Curated Furniture, Lighting & Decor Styling',
    ],
    imageUrl: '/images/services-landscape/1.webp',
    ctaText: 'Explore Interior (Softair)',
  },
  pmcHighlight: {
    subtitle: 'PMC Division',
    heading: 'Project Management Consultancy',
    description:
      'Our PMC division safeguards your investment from concept to handover. We provide independent cost estimation, BOQ auditing, contractor coordination, milestone tracking, and on-site quality assurance for residential and commercial builds.',
    features: [
      'BOQ Preparation, Tendering & Vendor Audits',
      'Schedule Tracking & Weekly Site Reporting',
      'MEP, Civil & Structural Quality Inspections',
      'Zero-Overrun Cost Control & Turnkey Handover',
    ],
    imageUrl: '/images/services-landscape/3.webp',
    ctaText: 'Explore PMC Division',
  },
  executionSequence: [
    {
      stepNumber: '01',
      title: 'Consultation',
      description:
        'We discuss your needs, style, budget, and site goals to understand your vision clearly.',
      iconName: 'comments',
    },
    {
      stepNumber: '02',
      title: 'Concept Design',
      description:
        'Our Softair team creates detailed concepts, layouts, BOQs, and 3D mood boards tailored to you.',
      iconName: 'ruler',
    },
    {
      stepNumber: '03',
      title: 'PMC & Execution',
      description:
        'We bring the design to life with quality materials, skilled work, and precise project management.',
      iconName: 'tools',
    },
    {
      stepNumber: '04',
      title: 'Final Reveal',
      description:
        'Your completed space is delivered beautifully finished, ready to enjoy with comfort and style.',
      iconName: 'home',
    },
  ],
  videoSection: {
    subtitle: 'Studio Walkthrough',
    heading: 'Craftsmanship & Site Precision in Motion',
    description:
      'Take an inside look at how our Softair interior designers and PMC engineers collaborate on luxury residences and commercial developments.',
    thumbnailUrl: '/images/background/2.webp',
    videoUrl: 'https://www.youtube.com/watch?v=C6rf51uHWJg',
    durationLabel: '02:45 Studio Film',
  },
  interiorPage: {
    heroTitle: 'Interior — Softair',
    heroSubtitle:
      'We create inspiring interiors that combine comfort, functionality, and timeless design. Every space is thoughtfully tailored to reflect your lifestyle.',
    heroImageUrl: '/images/background/2.webp',
    softairTitle: 'Softair: Warm Minimalism Meets Craftsmanship',
    softairSubtitle: 'Softair Division',
    softairDescription:
      'Softair translates personal stories into serene, functional interiors. From custom kitchens and handcrafted veneers to bespoke lighting and styling, every detail is prototyped in 3D before site execution.',
    softairImageUrl: '/images/services-landscape/2.webp',
    aboutHeading: 'We’re committed to turning your vision into reality',
    aboutDescription:
      'Our interior studio pairs seasoned spatial planners, lighting specialists, and master craftsmen under one roof—ensuring every element looks timeless and serves a meaningful purpose in daily life.',
    aboutHighlights: [
      '100% Custom Joinery & Factory-Finished Modular Systems',
      'Dedicated Design Director & Single-Point Client Manager',
      'Transparent Material Specifications with Certified Warranty',
      'Photorealistic 3D Renders Approved Before Site Execution',
    ],
    aboutImageUrl: '/images/misc/s1.webp',
  },
  pmcPage: {
    heroTitle: 'PMC Consultancy',
    heroSubtitle:
      'Independent engineering governance, BOQ auditing, contractor management, and on-time turnkey delivery.',
    heroImageUrl: '/images/background/2.webp',
    overviewTitle: 'Structured Site Governance for Complex Builds',
    overviewSubtitle: 'Project Management Consultancy',
    overviewDescription:
      'Whether you are constructing a luxury farmhouse, boutique hotel, or multi-floor commercial headquarters, Divine India Homes acts as your technical representative—controlling budgets, contractor billing, structural safety, and daily progress.',
    overviewImageUrl: '/images/services-landscape/5.webp',
    pillars: [
      {
        title: 'Pre-Construction & Tendering',
        description:
          'Feasibility analysis, detailed BOQ preparation, vendor pre-qualification, and transparent rate-analysis comparisons.',
      },
      {
        title: 'Cost & Billing Audits',
        description:
          'Measurement book verification, contractor RA bill certification, variation control, and cash-flow forecasting.',
      },
      {
        title: 'Quality & Safety Assurance',
        description:
          'Cube testing, reinforcement checks, MEP pressure tests, waterproofing audits, and strict EHS site protocols.',
      },
      {
        title: 'Schedule & Handover Control',
        description:
          'Critical-path tracking, weekly photographic progress reports, and 120-point snag-free commissioning.',
      },
    ],
  },
  contact: {
    heading: 'Get in Touch With Us',
    subheading:
      'Have a question regarding Softair Interiors or Project Management Consultancy (PMC)? We’re here and happy to hear from you.',
    phonePrimary: '+91 98110 45678',
    phoneSecondary: '+91 124 410 8900',
    emailPrimary: 'info@divineindiahomes.com',
    emailSecondary: 'pmc@divineindiahomes.com',
    officeAddress: 'Tower B, Galleria Corporate Enclave, DLF Phase IV, Gurugram, Delhi NCR',
    workingHours: 'Monday - Saturday 09.30 - 18.30',
    socialLinks: {
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com',
      youtube: 'https://youtube.com',
      linkedin: 'https://linkedin.com',
      whatsapp: 'https://wa.me/919811045678',
    },
  },
  footer: {
    aboutShort:
      'Transform your home, office, or commercial space with Divine India Homes — uniting Softair bespoke interior design and disciplined Project Management Consultancy (PMC).',
    copyrightText: 'Copyright 2026 Divine India Homes. All Rights Reserved.',
  },
  seo: {
    defaultTitle: 'Divine India Homes | Luxury Interior Design (Softair) & PMC',
    defaultDescription:
      'Divine India Homes offers bespoke residential and commercial interior design under Softair and end-to-end Project Management Consultancy (PMC) across India.',
    keywords: [
      'Divine India Homes',
      'Softair Interior Design',
      'Project Management Consultancy',
      'PMC Consultants',
      'Luxury Interior Designers India',
    ],
    ogImageUrl: '/images/slider/1.webp',
  },
};

const DEFAULT_SERVICES = [
  {
    title: 'Furniture & Decor Selection',
    slug: 'furniture-decor-selection',
    division: 'Softair',
    shortDescription:
      'Carefully curated furniture and decor pieces that elevate your space while maintaining harmony and balance.',
    fullDescription:
      'Carefully curated furniture and decor pieces that elevate your space while maintaining harmony and balance. We help you choose materials, textures, and accents that reflect your personality.',
    imageUrl: '/images/services/3.webp',
    highlights: ['Custom Millwork', 'Material Curation', 'Art & Styling'],
    order: 1,
    isFeatured: true,
  },
  {
    title: 'Concept Development',
    slug: 'concept-development',
    division: 'Softair',
    shortDescription:
      'Transforming ideas into cohesive design concepts, mood boards, and spatial identity tailored to your lifestyle.',
    fullDescription:
      'Transforming ideas into cohesive design concepts tailored to your vision and lifestyle. We define the creative direction, mood, and spatial identity before moving into detailed execution.',
    imageUrl: '/images/services/4.webp',
    highlights: ['Mood Boards', 'Spatial Identity', 'Material Palettes'],
    order: 2,
    isFeatured: true,
  },
  {
    title: 'Renovation & Space Planning',
    slug: 'renovation-space-planning',
    division: 'Interior',
    shortDescription:
      'Maximizing functionality through smart space planning and efficient renovation strategies.',
    fullDescription:
      'Maximizing functionality through smart space planning and efficient renovation strategies. We redesign layouts to improve flow, usability, and aesthetics.',
    imageUrl: '/images/services/5.webp',
    highlights: ['Layout Optimization', 'Structural Upgrades', 'Turnkey Retrofit'],
    order: 3,
    isFeatured: true,
  },
  {
    title: 'Visual Design Rendering',
    slug: 'visual-design-rendering',
    division: 'Softair',
    shortDescription:
      'Bringing your ideas to life with realistic 3D visuals showcasing materials, lighting, and spatial composition.',
    fullDescription:
      'Bringing your ideas to life with realistic 3D visuals that showcase materials, lighting, and spatial composition before site execution begins.',
    imageUrl: '/images/services/6.webp',
    highlights: ['4K 3D Renders', 'Lighting Simulation', 'GFC Drawings'],
    order: 4,
    isFeatured: true,
  },
  {
    title: 'Residential Interior Design',
    slug: 'residential-interior-design',
    division: 'Interior',
    shortDescription:
      'Creating personalized living spaces that combine comfort, style, and timeless functionality.',
    fullDescription:
      'Creating personalized living spaces that combine comfort, style, and functionality—from modern villas to timeless apartments.',
    imageUrl: '/images/services/1.webp',
    highlights: ['Luxury Villas', 'Modular Kitchens', 'Master Suites'],
    order: 5,
    isFeatured: true,
  },
  {
    title: 'Project Management Consultancy (PMC)',
    slug: 'project-management-consultancy',
    division: 'PMC',
    shortDescription:
      'Independent owner’s engineering covering BOQ audits, tendering, contractor billing, QA/QC, and milestone control.',
    fullDescription:
      'End-to-end PMC governance overseeing civil construction, MEP services, cost control, contractor RA bill certification, and on-time handover.',
    imageUrl: '/images/services/2.webp',
    highlights: ['BOQ & Tendering', 'QA/QC Inspections', 'Cost Control'],
    order: 6,
    isFeatured: true,
  },
];

const DEFAULT_PROJECTS = [
  {
    title: 'Modern Minimalist Living Room',
    slug: 'modern-minimalist-living-room',
    division: 'interior',
    tags: ['Private Residence', 'Open Space', 'Contemporary'],
    location: 'DLF Phase V, Gurugram',
    area: '6,400 Sq. Ft.',
    year: '2025',
    client: 'Kapoor Residence',
    status: 'Completed',
    description:
      'An expansive residence sculpted in warm travertine, smoked oak veneers, and concealed architectural lighting for effortless living.',
    coverImageUrl: '/images/projects-wide/1.webp',
    galleryUrls: ['/images/misc/l1.webp', '/images/misc/l2.webp', '/images/misc/l3.webp'],
    isFeaturedOnHome: true,
    order: 1,
  },
  {
    title: 'Luxury Contemporary Bedroom Suite',
    slug: 'luxury-contemporary-bedroom-suite',
    division: 'interior',
    tags: ['Master Suite', 'Luxury', 'Soft Lighting'],
    location: 'Sainik Farms, New Delhi',
    area: '9,200 Sq. Ft.',
    year: '2025',
    client: 'Mehra Estate',
    status: 'Completed',
    description:
      'Bespoke Softair interior execution featuring fluted walnut paneling, custom upholstery, and warm ambient lighting.',
    coverImageUrl: '/images/projects-wide/2.webp',
    galleryUrls: ['/images/misc/l2.webp', '/images/misc/l3.webp'],
    isFeaturedOnHome: true,
    order: 2,
  },
  {
    title: 'Scandinavian Inspired Kitchen Design',
    slug: 'scandinavian-inspired-kitchen-design',
    division: 'interior',
    tags: ['Kitchen', 'Nordic Style', 'Minimalist'],
    location: 'Vasant Vihar, New Delhi',
    area: '4,100 Sq. Ft.',
    year: '2024',
    client: 'Verma Residence',
    status: 'Completed',
    description:
      'Seamless island kitchen with book-matched stone counters, concealed pocket pantries, and custom dining millwork.',
    coverImageUrl: '/images/projects-wide/3.webp',
    galleryUrls: ['/images/misc/l1.webp'],
    isFeaturedOnHome: true,
    order: 3,
  },
  {
    title: 'Elegant Home Office Workspace',
    slug: 'elegant-home-office-workspace',
    division: 'interior',
    tags: ['Home Office', 'Productivity', 'Modern'],
    location: 'Noida Sector 44',
    area: '3,600 Sq. Ft.',
    year: '2024',
    client: 'S. Malhotra',
    status: 'Completed',
    description:
      'Acoustic-treated private library, custom bronze shelving, and natural linen textures tailored for focused executive work.',
    coverImageUrl: '/images/projects-wide/4.webp',
    galleryUrls: [],
    isFeaturedOnHome: true,
    order: 4,
  },
  {
    title: 'Warm Rustic Dining Room Concept',
    slug: 'warm-rustic-dining-room-concept',
    division: 'pmc',
    tags: ['Hospitality PMC', 'Cost Control', 'Turnkey'],
    location: 'Cyber City, Gurugram',
    area: '1,45,000 Sq. Ft.',
    year: '2025',
    client: 'Aurelia Group',
    status: 'Completed',
    description:
      'Full-scope PMC overseeing base-build upgrades, HVAC, MEP commissioning, and multi-contractor fit-out delivered ahead of schedule.',
    coverImageUrl: '/images/projects-wide/5.webp',
    galleryUrls: [],
    isFeaturedOnHome: true,
    order: 5,
  },
  {
    title: 'Luxury Marble Finish Redevelopment',
    slug: 'luxury-marble-finish-redevelopment',
    division: 'pmc',
    tags: ['Residential PMC', 'Marble', 'QA/QC'],
    location: 'Panchsheel Park, New Delhi',
    area: '22,000 Sq. Ft.',
    year: '2025',
    client: 'Bhatia Holdings',
    status: 'Completed',
    description:
      'Multi-floor luxury residential redevelopment managed from structural execution and waterproofing to stone finishing and commissioning.',
    coverImageUrl: '/images/projects-wide/6.webp',
    galleryUrls: [],
    isFeaturedOnHome: true,
    order: 6,
  },
];

const DEFAULT_TEAM = [
  {
    name: 'Ananya Verma',
    role: 'Principal Interior Architect — Softair',
    division: 'interior',
    bio: 'Leads spatial storytelling, bespoke materiality, and luxury residential transformations.',
    experience: '14+ Years',
    imageUrl: '/images/team/2.webp',
    order: 1,
  },
  {
    name: 'Kabir Mehta',
    role: 'Head of 3D Visualization & Styling',
    division: 'interior',
    bio: 'Specializes in photorealistic architectural rendering, lighting choreography, and custom joinery.',
    experience: '10+ Years',
    imageUrl: '/images/team/3.webp',
    order: 2,
  },
  {
    name: 'Rajesh Sharma',
    role: 'Director — PMC Consultancy',
    division: 'pmc',
    bio: 'Civil engineer & PMP-certified director governing cost engineering and multi-site delivery.',
    experience: '18+ Years',
    imageUrl: '/images/team/3.webp',
    order: 3,
  },
  {
    name: 'Neha Kulkarni',
    role: 'Lead QA/QC & Cost Control Manager',
    division: 'pmc',
    bio: 'Manages baseline schedules, BOQ rate benchmarking, and transparent RA bill certification.',
    experience: '11+ Years',
    imageUrl: '/images/team/2.webp',
    order: 4,
  },
];

const DEFAULT_TESTIMONIALS = [
  {
    quote:
      'They transformed our home into a warm, elegant space. Every detail felt intentional and refined.',
    authorName: 'Siddharth & Ritu Kapoor',
    location: 'Gurugram, Delhi NCR',
    projectType: 'Softair Interior',
    rating: 5,
    order: 1,
    isActive: true,
  },
  {
    quote:
      'The layout, PMC cost tracking, and design execution exceeded expectations. Our space now feels larger, brighter, and delivered on time.',
    authorName: 'Arjun Nair',
    location: 'Cyber City, Gurugram',
    projectType: 'PMC Division',
    rating: 5,
    order: 2,
    isActive: true,
  },
  {
    quote:
      'From concept to finish, everything was flawless. Our home now feels both functional and beautiful.',
    authorName: 'Dr. Vikram Mehra',
    location: 'Sainik Farms, New Delhi',
    projectType: 'Turnkey Villa',
    rating: 5,
    order: 3,
    isActive: true,
  },
];

const DEFAULT_GALLERY_SHOTS = [
  {
    title: '3D Lounge & Material Study',
    section: 'interior-3d',
    category: '3D Render',
    caption: 'Photorealistic Softair visualization approved prior to millwork production.',
    imageUrl: '/images/misc/l1.webp',
    order: 1,
  },
  {
    title: '3D Suite & Lighting Choreography',
    section: 'interior-3d',
    category: '3D Render',
    caption: 'Warm walnut headboard wall with calibrated indirect illumination.',
    imageUrl: '/images/misc/l2.webp',
    order: 2,
  },
  {
    title: 'Executed Marble & Joinery Work',
    section: 'interior-3d',
    category: 'Executed Work',
    caption: 'Completed Softair turnkey installation with custom stone & brass finishes.',
    imageUrl: '/images/misc/l3.webp',
    order: 3,
  },
  {
    title: 'Site Supervision & Structural Audit',
    section: 'pmc-shots',
    category: 'Civil QA/QC',
    caption: 'Pre-pour reinforcement and finishing inspection by PMC resident engineer.',
    imageUrl: '/images/services-landscape/4.webp',
    order: 1,
  },
  {
    title: 'On-Site Facade & Envelope Check',
    section: 'pmc-shots',
    category: 'Site Governance',
    caption: 'Weekly contractor coordination aligning civil, glazing, and MEP milestones.',
    imageUrl: '/images/services-landscape/5.webp',
    order: 2,
  },
  {
    title: 'MEP Commissioning & Handover Snag',
    section: 'pmc-shots',
    category: 'MEP & Handover',
    caption: '120-point quality audit prior to final client possession.',
    imageUrl: '/images/services-landscape/6.webp',
    order: 3,
  },
];

export async function runSeed({ forceResetContent = false } = {}) {
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@divineindiahomes.com').toLowerCase().trim();
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe@2026!';
  const adminName = process.env.ADMIN_NAME || 'Divine India Homes Admin';

  const existingAdminCount = await AdminUser.countDocuments();
  if (existingAdminCount === 0) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await AdminUser.create({
      name: adminName,
      email: adminEmail,
      passwordHash,
      role: 'admin',
      mustChangePassword: adminPassword === 'ChangeMe@2026!',
    });
    console.log(`[Seed] Created initial admin user: ${adminEmail}`);
  }

  const existingSite = await SiteContent.findOne({ key: 'primary' });
  if (!existingSite || forceResetContent) {
    await SiteContent.findOneAndUpdate(
      { key: 'primary' },
      { $set: DEFAULT_SITE_CONTENT },
      { upsert: true, new: true }
    );
    console.log('[Seed] Seeded SiteContent');
  }

  if ((await Service.countDocuments()) === 0 || forceResetContent) {
    if (forceResetContent) await Service.deleteMany({});
    await Service.insertMany(DEFAULT_SERVICES);
    console.log('[Seed] Seeded Services');
  }

  if ((await Project.countDocuments()) === 0 || forceResetContent) {
    if (forceResetContent) await Project.deleteMany({});
    await Project.insertMany(DEFAULT_PROJECTS);
    console.log('[Seed] Seeded Projects');
  }

  if ((await TeamMember.countDocuments()) === 0 || forceResetContent) {
    if (forceResetContent) await TeamMember.deleteMany({});
    await TeamMember.insertMany(DEFAULT_TEAM);
    console.log('[Seed] Seeded TeamMembers');
  }

  if ((await Testimonial.countDocuments()) === 0 || forceResetContent) {
    if (forceResetContent) await Testimonial.deleteMany({});
    await Testimonial.insertMany(DEFAULT_TESTIMONIALS);
    console.log('[Seed] Seeded Testimonials');
  }

  if ((await GalleryShot.countDocuments()) === 0 || forceResetContent) {
    if (forceResetContent) await GalleryShot.deleteMany({});
    await GalleryShot.insertMany(DEFAULT_GALLERY_SHOTS);
    console.log('[Seed] Seeded GalleryShots');
  }
}
