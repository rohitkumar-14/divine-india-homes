import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    contact: { type: String, default: '', trim: true },
    email: { type: String, trim: true, default: '' },
    inquiryType: { type: String, enum: ['PMC', 'Interior', 'Consultation'], required: true },
    message: { type: String, default: '', trim: true },
    sourcePage: { type: String, default: 'contact' },
    projectType: { type: String, default: '', trim: true },
    propertySize: { type: String, default: '', trim: true },
    designStyle: { type: String, default: '', trim: true },
    timeline: { type: String, default: '', trim: true },
    additionalServices: [{ type: String }],
    budgetRange: { type: String, default: '', trim: true },
    status: { type: String, enum: ['new', 'in-review', 'contacted', 'closed'], default: 'new', index: true },
    adminNotes: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.models.Inquiry || mongoose.model('Inquiry', inquirySchema);
