import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true },
    division: { type: String, enum: ['Interior', 'PMC', 'Softair'], default: 'Interior' },
    shortDescription: { type: String, required: true },
    fullDescription: { type: String, default: '' },
    imageUrl: { type: String, required: true },
    highlights: [{ type: String }],
    order: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Service || mongoose.model('Service', serviceSchema);
