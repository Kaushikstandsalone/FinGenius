import express from 'express';
import multer from 'multer';
import { chatWithAI, scanReceipt } from '../controllers/aiController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Setup Multer for image uploads
const upload = multer({ dest: 'uploads/' });

router.post('/chat', protect, chatWithAI);
router.post('/scan', protect, upload.single('receipt'), scanReceipt);

export default router;
