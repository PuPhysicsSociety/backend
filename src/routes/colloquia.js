import { Router } from 'express';
import { getAll, getOne, create, update, remove } from '../controllers/colloquia.js';
import { uploadColloquium, handleColloquiumFiles } from '../middleware/upload.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
const upload = [requireAuth, uploadColloquium, handleColloquiumFiles];

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/', ...upload, create);
router.put('/:id', ...upload, update);
router.delete('/:id', requireAuth, remove);

export default router;
