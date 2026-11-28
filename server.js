require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json({ limit: '20kb' }));
app.use(express.static(path.join(__dirname, 'public')));

const Project = mongoose.model('Project', new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  tech: [String],
  repoUrl: String,
  liveUrl: String,
  order: { type: Number, default: 0 }
}, { timestamps: true }));

const Message = mongoose.model('Message', new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, trim: true, maxlength: 200 },
  message: { type: String, required: true, maxlength: 2000 }
}, { timestamps: true }));
const requireAdmin = (req, res, next) =>
  req.get('x-admin-key') && req.get('x-admin-key') === process.env.ADMIN_KEY
    ? next()
    : res.status(401).json({ error: 'Invalid admin key.' });

app.get('/api/projects', async (_req, res) => {
  try {
    res.json(await Project.find().sort({ order: 1, createdAt: -1 }));
  } catch {
    res.status(500).json({ error: 'Could not load projects.' });
  }
});

app.post('/api/projects', requireAdmin, async (req, res) => {
  try {
    res.status(201).json(await Project.create(req.body));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.delete('/api/projects/:id', requireAdmin, async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.status(204).end();
  } catch {
    res.status(400).json({ error: 'Invalid project id.' });
  }
});

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message || !/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ error: 'Enter your name, a valid email, and a message.' });
  }
  try {
    await Message.create({ name, email, message });
    res.status(201).json({ ok: true });
  } catch {
    res.status(500).json({ error: 'Could not send your message. Try again.' });
  }
});

const PORT = process.env.PORT || 3000;
mongoose.connect(process.env.MONGODB_URI)
  .then(() => app.listen(PORT, () => console.log(`Running on http://localhost:${PORT}`)))
  .catch(err => { console.error('MongoDB connection failed:', err.message); process.exit(1); });
