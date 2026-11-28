import mongoose from 'mongoose';
const skillSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: { type: String, default: 'Other' },
  level: { type: String, default: 'Learning' },
}, { timestamps: true });
export default mongoose.model('Skill', skillSchema);
