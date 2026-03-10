import express from 'express';
import { listMPProfiles, getMPProfile } from '../controllers/mp.controller.js';
import authMiddleware from '../middleware/auth.middleware.js';

const router = express.Router();

// MPs and public can view listings
router.get('/', authMiddleware, listMPProfiles);
router.get('/:id', authMiddleware, getMPProfile);

export default router;
