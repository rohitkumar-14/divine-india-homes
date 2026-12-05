import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true },
    division: { type: String, enum: ['interior', 'pmc'], required: true, index: true },
    tags: [{ type: String }],
    location: { type: String, default: '' },
    area: { type: String, default: '' },
    year: { type: String, default: '' },
    client: { type: String, default: '' },
    status: { type: String, default: 'Completed' },
    description: { type: String, default: '' },
    coverImageUrl: { type: String, required: true },
    galleryUrls: [{ type: String }],
    isFeaturedOnHome: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Project || mongoose.model('Project', projectSchema);
