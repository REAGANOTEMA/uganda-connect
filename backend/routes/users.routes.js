import express from 'express';
import { listUsers, getUserById } from '../controllers/users.controller.js';
import authMiddleware from '../middleware/auth.middleware.js';
import roleMiddleware from '../middleware/role.middleware.js';

const router = express.Router();

// only admins can list all users
router.get('/', authMiddleware, roleMiddleware(['System Administrator']), listUsers);
router.get('/:id', authMiddleware, getUserById);

export default router;
