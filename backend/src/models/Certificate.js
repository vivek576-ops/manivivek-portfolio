
import mongoose from 'mongoose';

const certificateSchema = new mongoose.Schema({
  title: { type: String, required: true },
  issuer: { type: String, required: true },
  issuedAt: String,
  credentialId: String,
  fileUrl: { type: String, required: true },
  fileType: String,
  publicId: String,
  resourceType: String,
  category: { type: String, default: 'Other' },
}, { timestamps: true });

export default mongoose.model('Certificate', certificateSchema);
