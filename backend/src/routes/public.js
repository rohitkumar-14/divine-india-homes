import express from 'express';
import { z } from 'zod';
import SiteContent from '../models/SiteContent.js';
import Service from '../models/Service.js';
import Project from '../models/Project.js';
import TeamMember from '../models/TeamMember.js';
import Testimonial from '../models/Testimonial.js';
import GalleryShot from '../models/GalleryShot.js';
import Inquiry from '../models/Inquiry.js';
import { csrfGuard } from '../middleware/auth.js';
import { inquiryLimiter } from '../middleware/rateLimiter.js';
import { validateBody } from '../middleware/validate.js';
import { DEFAULT_SITE_CONTENT } from '../utils/seed.js';

const router = express.Router();

const inquirySchema = z
  .object({
    name: z.string().trim().min(2, 'Name is required').max(120),
    contact: z.string().trim().max(30).optional().default(''),
    email: z
      .string()
      .trim()
      .email('Please enter a valid email address')
      .optional()
      .or(z.literal('')),
    inquiryType: z.enum(['PMC', 'Interior', 'Consultation'], {
      errorMap: () => ({ message: 'Please select PMC, Interior, or Consultation' }),
    }),
    message: z.string().trim().max(2000).optional().default(''),
    sourcePage: z.string().trim().max(50).optional().default('contact'),
    projectType: z.string().trim().max(120).optional().default(''),
    propertySize: z.string().trim().max(120).optional().default(''),
    designStyle: z.string().trim().max(120).optional().default(''),
    timeline: z.string().trim().max(120).optional().default(''),
    additionalServices: z.array(z.string().trim().max(120)).optional().default([]),
    budgetRange: z.string().trim().max(120).optional().default(''),
  })
  .refine((data) => (data.contact && data.contact.length >= 7) || (data.email && data.email.length > 0), {
    message: 'Please provide a valid Contact number or Email address',
    path: ['contact'],
  });

router.get('/site-bundle', async (_req, res) => {
  try {
    const [siteDoc, services, projects, team, testimonials, galleryShots] = await Promise.all([
      SiteContent.findOne({ key: 'primary' }).lean(),
      Service.find().sort({ order: 1, createdAt: -1 }).lean(),
      Project.find().sort({ order: 1, createdAt: -1 }).lean(),
      TeamMember.find().sort({ order: 1, createdAt: -1 }).lean(),
      Testimonial.find({ isActive: true }).sort({ order: 1, createdAt: -1 }).lean(),
      GalleryShot.find().sort({ order: 1, createdAt: -1 }).lean(),
    ]);

    return res.json({
      siteContent: siteDoc || DEFAULT_SITE_CONTENT,
      services,
      projects,
      team,
      testimonials,
      galleryShots,
    });
  } catch (error) {
    console.error('[Public Site Bundle Error]', error);
    return res.status(500).json({ error: 'Failed to load website content' });
  }
});

router.post('/inquiries', csrfGuard, inquiryLimiter, validateBody(inquirySchema), async (req, res) => {
  try {
    const inquiry = await Inquiry.create(req.validatedBody);
    return res.status(201).json({
      success: true,
      id: String(inquiry._id),
      message: 'Thank you! Our team will reach out shortly.',
    });
  } catch (error) {
    console.error('[Inquiry Create Error]', error);
    return res.status(500).json({ error: 'Unable to submit inquiry at this time' });
  }
});

export default router;
