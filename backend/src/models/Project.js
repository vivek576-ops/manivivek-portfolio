import mongoose from 'mongoose';
const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  category: { type: String, required: true },
  summary: { type: String, required: true },
  technologies: [{ type: String }],
  githubUrl: String,
  liveUrl: String,
  imageUrl: String,
  featured: { type: Boolean, default: false },
  details: String,
}, { timestamps: true });
export default mongoose.model('Project', projectSchema);
