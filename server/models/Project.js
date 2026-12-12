import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, required: true, trim: true, maxlength: 1000 },
  tags: [{ type: String, trim: true, maxlength: 40 }],
  liveLink: { type: String, default: '#' },
  githubLink: { type: String, default: '#' },
  image: { type: String, default: '' },
  order: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model('Project', projectSchema);
