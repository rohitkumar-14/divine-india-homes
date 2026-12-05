import express from 'express';
import { z } from 'zod';
import SiteContent from '../models/SiteContent.js';
import Service from '../models/Service.js';
import Project from '../models/Project.js';
import TeamMember from '../models/TeamMember.js';
import Testimonial from '../models/Testimonial.js';
import GalleryShot from '../models/GalleryShot.js';
import Inquiry from '../models/Inquiry.js';
import { csrfGuard, requireAdmin, requireAuth } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { isSafeMediaUrl } from '../utils/driveUrl.js';

const router = express.Router();

router.use(requireAuth, requireAdmin, csrfGuard);

const safeUrlSchema = z
  .string()
  .trim()
  .refine((val) => isSafeMediaUrl(val), { message: 'Only http(s) or relative URLs are allowed' });

const serviceSchema = z.object({
  title: z.string().trim().min(2).max(160),
  slug: z.string().trim().min(2).max(160).optional(),
  division: z.enum(['Interior', 'PMC', 'Softair']).default('Interior'),
  shortDescription: z.string().trim().min(5).max(500),
  fullDescription: z.string().trim().max(3000).optional().default(''),
  imageUrl: safeUrlSchema.refine((v) => v.length > 0, 'Image URL is required'),
  highlights: z.array(z.string().trim()).optional().default([]),
  order: z.coerce.number().int().min(0).default(0),
  isFeatured: z.boolean().default(true),
});

const projectSchema = z.object({
  title: z.string().trim().min(2).max(180),
  slug: z.string().trim().min(2).max(180).optional(),
  division: z.enum(['interior', 'pmc']),
  tags: z.array(z.string().trim()).optional().default([]),
  location: z.string().trim().max(150).optional().default(''),
  area: z.string().trim().max(80).optional().default(''),
  year: z.string().trim().max(20).optional().default(''),
  client: z.string().trim().max(120).optional().default(''),
  status: z.string().trim().max(60).optional().default('Completed'),
  description: z.string().trim().max(3000).optional().default(''),
  coverImageUrl: safeUrlSchema.refine((v) => v.length > 0, 'Cover image URL is required'),
  galleryUrls: z.array(safeUrlSchema).optional().default([]),
  isFeaturedOnHome: z.boolean().default(true),
  order: z.coerce.number().int().min(0).default(0),
});

const teamSchema = z.object({
  name: z.string().trim().min(2).max(120),
  role: z.string().trim().min(2).max(140),
  division: z.enum(['interior', 'pmc', 'leadership']).default('interior'),
  bio: z.string().trim().max(1000).optional().default(''),
  experience: z.string().trim().max(60).optional().default(''),
  imageUrl: safeUrlSchema.refine((v) => v.length > 0, 'Profile image URL is required'),
  order: z.coerce.number().int().min(0).default(0),
});

const testimonialSchema = z.object({
  quote: z.string().trim().min(5).max(1000),
  authorName: z.string().trim().min(2).max(120),
  location: z.string().trim().max(120).optional().default(''),
  projectType: z.string().trim().max(120).optional().default(''),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  order: z.coerce.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
});

const gallerySchema = z.object({
  title: z.string().trim().min(2).max(160),
  section: z.enum(['interior-3d', 'pmc-shots']),
  category: z.string().trim().max(80).optional().default(''),
  caption: z.string().trim().max(400).optional().default(''),
  imageUrl: safeUrlSchema.refine((v) => v.length > 0, 'Image URL is required'),
  order: z.coerce.number().int().min(0).default(0),
});

const inquiryUpdateSchema = z.object({
  status: z.enum(['new', 'in-review', 'contacted', 'closed']).optional(),
  adminNotes: z.string().trim().max(2000).optional(),
});

function toSlug(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

router.get('/overview', async (_req, res) => {
  try {
    const [services, projects, team, testimonials, galleryShots, totalInquiries, newInquiries] =
      await Promise.all([
        Service.countDocuments(),
        Project.countDocuments(),
        TeamMember.countDocuments(),
        Testimonial.countDocuments(),
        GalleryShot.countDocuments(),
        Inquiry.countDocuments(),
        Inquiry.countDocuments({ status: 'new' }),
      ]);

    return res.json({
      counts: {
        services,
        projects,
        team,
        testimonials,
        galleryShots,
        totalInquiries,
        newInquiries,
      },
    });
  } catch {
    return res.status(500).json({ error: 'Failed to load dashboard overview' });
  }
});

router.get('/site-content', async (_req, res) => {
  const doc = await SiteContent.findOne({ key: 'primary' }).lean();
  return res.json({ siteContent: doc });
});

router.put('/site-content', async (req, res) => {
  try {
    const allowedSections = [
      'brand',
      'hero',
      'about',
      'softairHighlight',
      'pmcHighlight',
      'executionSequence',
      'videoSection',
      'interiorPage',
      'pmcPage',
      'contact',
      'footer',
      'seo',
    ];

    const updatePayload = {};
    for (const key of allowedSections) {
      if (req.body[key] !== undefined) {
        updatePayload[key] = req.body[key];
      }
    }

    const updated = await SiteContent.findOneAndUpdate(
      { key: 'primary' },
      { $set: updatePayload },
      { upsert: true, new: true, runValidators: true }
    ).lean();

    return res.json({ siteContent: updated });
  } catch (error) {
    console.error('[Update SiteContent Error]', error);
    return res.status(400).json({ error: 'Failed to update site content' });
  }
});

function createCrudHandlers(Model, schema, { sort = { order: 1, createdAt: -1 }, autoSlug = false } = {}) {
  const list = async (_req, res) => {
    const items = await Model.find().sort(sort).lean();
    return res.json({ items });
  };

  const create = [
    validateBody(schema),
    async (req, res) => {
      try {
        const data = { ...req.validatedBody };
        if (autoSlug && !data.slug && data.title) {
          data.slug = `${toSlug(data.title)}-${Date.now().toString(36).slice(-4)}`;
        }
        const created = await Model.create(data);
        return res.status(201).json({ item: created });
      } catch (error) {
        console.error('[CRUD Create Error]', error);
        return res.status(400).json({ error: 'Failed to create item' });
      }
    },
  ];

  const update = [
    validateBody(schema),
    async (req, res) => {
      try {
        const data = { ...req.validatedBody };
        if (autoSlug && !data.slug && data.title) {
          data.slug = toSlug(data.title);
        }
        const updated = await Model.findByIdAndUpdate(req.params.id, { $set: data }, { new: true });
        if (!updated) return res.status(404).json({ error: 'Item not found' });
        return res.json({ item: updated });
      } catch {
        return res.status(400).json({ error: 'Failed to update item' });
      }
    },
  ];

  const remove = async (req, res) => {
    try {
      const deleted = await Model.findByIdAndDelete(req.params.id);
      if (!deleted) return res.status(404).json({ error: 'Item not found' });
      return res.json({ success: true });
    } catch {
      return res.status(400).json({ error: 'Failed to delete item' });
    }
  };

  return { list, create, update, remove };
}

const serviceCrud = createCrudHandlers(Service, serviceSchema, { autoSlug: true });
router.get('/services', serviceCrud.list);
router.post('/services', ...serviceCrud.create);
router.put('/services/:id', ...serviceCrud.update);
router.delete('/services/:id', serviceCrud.remove);

const projectCrud = createCrudHandlers(Project, projectSchema, { autoSlug: true });
router.get('/projects', projectCrud.list);
router.post('/projects', ...projectCrud.create);
router.put('/projects/:id', ...projectCrud.update);
router.delete('/projects/:id', projectCrud.remove);

const teamCrud = createCrudHandlers(TeamMember, teamSchema);
router.get('/team', teamCrud.list);
router.post('/team', ...teamCrud.create);
router.put('/team/:id', ...teamCrud.update);
router.delete('/team/:id', teamCrud.remove);

const testimonialCrud = createCrudHandlers(Testimonial, testimonialSchema);
router.get('/testimonials', testimonialCrud.list);
router.post('/testimonials', ...testimonialCrud.create);
router.put('/testimonials/:id', ...testimonialCrud.update);
router.delete('/testimonials/:id', testimonialCrud.remove);

const galleryCrud = createCrudHandlers(GalleryShot, gallerySchema);
router.get('/gallery', galleryCrud.list);
router.post('/gallery', ...galleryCrud.create);
router.put('/gallery/:id', ...galleryCrud.update);
router.delete('/gallery/:id', galleryCrud.remove);

router.get('/inquiries', async (_req, res) => {
  const items = await Inquiry.find().sort({ createdAt: -1 }).lean();
  return res.json({ items });
});

router.patch('/inquiries/:id', validateBody(inquiryUpdateSchema), async (req, res) => {
  try {
    const updated = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { $set: req.validatedBody },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: 'Inquiry not found' });
    return res.json({ item: updated });
  } catch {
    return res.status(400).json({ error: 'Failed to update inquiry' });
  }
});

router.delete('/inquiries/:id', async (req, res) => {
  try {
    const deleted = await Inquiry.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Inquiry not found' });
    return res.json({ success: true });
  } catch {
    return res.status(400).json({ error: 'Failed to delete inquiry' });
  }
});

export default router;
