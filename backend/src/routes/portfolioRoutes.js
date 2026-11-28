import { Router } from 'express';
import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import Certificate from '../models/Certificate.js';
import Resume from '../models/Resume.js';
import requireAdmin from '../middleware/requireAdmin.js';
import cloudinary from '../config/cloudinary.js';

const router = Router();
router.get('/projects', async (_req, res) => res.json(await Project.find().sort({ featured: -1, createdAt: -1 })));
router.get('/skills', async (_req, res) => res.json(await Skill.find().sort({ category: 1, name: 1 })));
router.get('/certificates', async (_req, res) => res.json(await Certificate.find().sort({ createdAt: -1 })));
router.get('/resume', async (_req, res) => res.json(await Resume.findOne().sort({ createdAt: -1 })));

router.delete('/certificates/:id', requireAdmin, async (req, res) => {
  try {
    const certificate = await Certificate.findById(req.params.id);

    if (!certificate) {
      return res.status(404).json({
        message: 'Certificate not found'
      });
    }

    if (certificate.publicId) {
      await cloudinary.uploader.destroy(
        certificate.publicId,
        {
          resource_type: certificate.resourceType || 'image'
        }
      );
    }

    await Certificate.findByIdAndDelete(req.params.id);

    res.json({
      message: 'Certificate deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

router.post('/projects', requireAdmin, async (req, res) => {
  const item = await Project.create(req.body);
  res.status(201).json(item);
});
router.delete('/projects/:id', requireAdmin, async (req, res) => {
  await Project.findByIdAndDelete(req.params.id); res.json({ message: 'Project deleted' });
});
router.post('/skills', requireAdmin, async (req, res) => {
  const item = await Skill.create(req.body); res.status(201).json(item);
});
router.delete('/skills/:id', requireAdmin, async (req, res) => {
  await Skill.findByIdAndDelete(req.params.id); res.json({ message: 'Skill deleted' });
});
export default router;
