import { Router } from 'express';
import { getAll, getOne, create, update, remove, addSuppliment, removeSuppliment } from '../controllers/lectureSeries.js';
import { uploadLectureSeries, handleLectureSeriesFiles } from '../middleware/upload.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
const upload = [requireAuth, uploadLectureSeries, handleLectureSeriesFiles];

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', ...upload, create);
router.put('/:id', ...upload, update);
router.post('/:id/suppliments', requireAuth, addSuppliment);
router.delete('/:id/suppliments', requireAuth, removeSuppliment);
router.delete('/:id', requireAuth, remove);

export default router;
