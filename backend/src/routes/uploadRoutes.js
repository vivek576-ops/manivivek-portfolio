
import { Router } from 'express';
import { Readable } from 'node:stream';

import cloudinary, { upload } from '../config/cloudinary.js';
import requireAdmin from '../middleware/requireAdmin.js';

import Certificate from '../models/Certificate.js';
import Resume from '../models/Resume.js';

const router = Router();

function uploadToCloudinary(file) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'manivivek-portfolio',
        resource_type: 'auto',
        public_id: `${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9.-]/g, '-')}`
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );

    Readable.from(file.buffer).pipe(stream);
  });
}

router.post(
  '/certificate',
  requireAdmin,
  upload.single('file'),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          message: 'Choose a certificate file'
        });
      }

      const result = await uploadToCloudinary(req.file);

      const title = req.body.title?.trim();
      const issuer = req.body.issuer?.trim();

      if (!title || !issuer) {
        return res.status(400).json({
          message: 'Certificate title and issuer are required'
        });
      }

// Prevent duplicate certificate entries with the same details.
const existing = await Certificate.findOne({
  title,
  issuer,
  issuedAt: req.body.issuedAt || ''
});

if (existing) {
  return res.status(409).json({
    message: 'This certificate is already uploaded'
  });
}

const certificate = await Certificate.create({
  title,
  issuer,
  issuedAt: req.body.issuedAt,
  credentialId: req.body.credentialId,
  category: req.body.category,
  fileUrl: result.secure_url,
  fileType: req.file.mimetype,
  publicId: result.public_id,
  resourceType: result.resource_type
});

      res.status(201).json(certificate);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

router.post(
  '/resume',
  requireAdmin,
  upload.single('file'),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          message: 'Choose a resume file'
        });
      }

      const result = await uploadToCloudinary(req.file);

      const resume = await Resume.create({
        fileUrl: result.secure_url,
        fileName: req.file.originalname
      });

      res.status(201).json(resume);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

export default router;
