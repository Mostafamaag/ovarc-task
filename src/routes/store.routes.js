import { Router } from 'express';
import { downloadReport } from '../controllers/store.controller.js';

const router = Router();

router.get('/:id/download-report', downloadReport);

export default router;