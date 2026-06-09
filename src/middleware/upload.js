import multer from 'multer';
import { pick } from 'lodash-es';
import cloudinary from '../config/cloudinary.js';

export const uploadLectureSeries = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024 },
}).fields([
  { name: 'thumbnail', maxCount: 1 },
  { name: 'suppliments', maxCount: 10 },
]);

const uploadToCloudinary = (buffer, options) =>
  new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(options, (err, result) => (err ? reject(err) : resolve(result)))
      .end(buffer);
  });

export const handleLectureSeriesFiles = async (req, res, next) => {
  try {
    const files = req.files || {};

    if (files.thumbnail?.[0]) {
      const result = await uploadToCloudinary(files.thumbnail[0].buffer, {
        folder: 'physics-society/lecture-series/thumbnails',
        resource_type: 'image',
      });
      req.uploadedThumbnail = result.secure_url;
    }

    if (files.suppliments) {
      req.uploadedSuppliments = await Promise.all(
        files.suppliments.map(async (file) => {
          const result = await uploadToCloudinary(file.buffer, {
            folder: 'physics-society/lecture-series/supplements',
            resource_type: 'raw',
            use_filename: true,
            unique_filename: true,
          });
          return pick(
            { ...result, name: file.originalname, type: file.mimetype, source: 'cloudinary' },
            ['secure_url', 'name', 'type', 'source']
          );
        })
      );
    }

    next();
  } catch (err) {
    res.status(500).json({ success: false, message: `File upload failed: ${err.message}` });
  }
};

export const uploadColloquium = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
}).single('poster');

export const handleColloquiumFiles = async (req, res, next) => {
  try {
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer, {
        folder: 'physics-society/colloquia/posters',
        resource_type: 'image',
      });
      req.uploadedPoster = result.secure_url;
    }
    next();
  } catch (err) {
    res.status(500).json({ success: false, message: `File upload failed: ${err.message}` });
  }
};
