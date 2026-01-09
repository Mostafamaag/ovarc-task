import { Router } from 'express';
import { upload } from '../config/multer.js';
import { uploadInventory } from '../controllers/inventory.controller.js';

const router = Router();

router.post('/upload', upload.single('file'), uploadInventory);

export default router;
