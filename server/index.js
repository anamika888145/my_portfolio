import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Contact from './models/Contact.js';
import Project from './models/Project.js';
import { requireAdmin } from './middleware/auth.js';

const app = express();
const PORT = process.env.PORT || 5000;
app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(',') || true }));
app.use(express.json({ limit: '20kb' }));

const contactLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: 'draft-8', legacyHeaders: false, message: { message: 'Too many messages. Please try again later.' } });
const validEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

app.get('/api/health', (_req, res) => res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' }));

app.post('/api/contact', contactLimiter, async (req, res) => {
  try {
    const name = String(req.body.name || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const message = String(req.body.message || '').trim();
    if (!name || name.length > 80 || !validEmail(email) || email.length > 254 || !message || message.length > 5000) {
      return res.status(400).json({ message: 'Please enter a valid name, email and message (up to 5,000 characters).' });
    }
    if (mongoose.connection.readyState !== 1) return res.status(503).json({ message: 'Contact service is temporarily unavailable. Please try again later.' });
    await Contact.create({ name, email, message });
    return res.status(201).json({ message: 'Your message has been saved successfully!' });
  } catch (error) {
    console.error('Contact submission failed:', error.message);
    return res.status(500).json({ message: 'Unable to save your message right now.' });
  }
});

app.get('/api/projects', async (_req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) return res.json([]);
    const projects = await Project.find().sort({ order: 1, createdAt: -1 }).lean();
    res.json(projects);
  } catch { res.status(500).json({ message: 'Unable to load projects.' }); }
});

app.post('/api/admin/login', rateLimit({ windowMs: 15 * 60 * 1000, limit: 10 }), async (req, res) => {
  const { email, password } = req.body || {};
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD_HASH || !process.env.JWT_SECRET) return res.status(503).json({ message: 'Admin login is not configured on the server.' });
  const emailMatches = String(email || '').toLowerCase() === process.env.ADMIN_EMAIL.toLowerCase();
  const passwordMatches = await bcrypt.compare(String(password || ''), process.env.ADMIN_PASSWORD_HASH);
  if (!emailMatches || !passwordMatches) return res.status(401).json({ message: 'Incorrect email or password.' });
  const token = jwt.sign({ role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '8h' });
  res.json({ token, message: 'Login successful.' });
});

app.get('/api/admin/messages', requireAdmin, async (_req, res) => {
  const messages = await Contact.find().sort({ createdAt: -1 }).lean();
  res.json(messages);
});
app.patch('/api/admin/messages/:id/read', requireAdmin, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid message id.' });
  const item = await Contact.findByIdAndUpdate(req.params.id, { read: true }, { new: true });
  if (!item) return res.status(404).json({ message: 'Message not found.' });
  res.json(item);
});
app.delete('/api/admin/messages/:id', requireAdmin, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid message id.' });
  const item = await Contact.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: 'Message not found.' });
  res.json({ message: 'Message deleted.' });
});
app.post('/api/admin/projects', requireAdmin, async (req, res) => {
  const { title, description, tags = [], liveLink = '#', githubLink = '#', image = '', order = 0 } = req.body || {};
  if (!String(title || '').trim() || !String(description || '').trim() || !Array.isArray(tags)) return res.status(400).json({ message: 'Title, description and tags are required.' });
  const project = await Project.create({ title, description, tags, liveLink, githubLink, image, order });
  res.status(201).json(project);
});
app.put('/api/admin/projects/:id', requireAdmin, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid project id.' });
  const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!project) return res.status(404).json({ message: 'Project not found.' });
  res.json(project);
});
app.delete('/api/admin/projects/:id', requireAdmin, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid project id.' });
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found.' });
  res.json({ message: 'Project deleted.' });
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: 'Something went wrong.' });
});

if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI).then(() => console.log('MongoDB connected')).catch((error) => console.error('MongoDB connection failed:', error.message));
} else {
  console.warn('MONGODB_URI is missing. Database routes will be unavailable until configured.');
}

app.listen(PORT, () => console.log(`API server listening on port ${PORT}`));
