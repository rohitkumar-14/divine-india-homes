import mongoose from 'mongoose';

const galleryShotSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    section: { type: String, enum: ['interior-3d', 'pmc-shots'], required: true, index: true },
    category: { type: String, default: '' },
    caption: { type: String, default: '' },
    imageUrl: { type: String, required: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.GalleryShot || mongoose.model('GalleryShot', galleryShotSchema);
