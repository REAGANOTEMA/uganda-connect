import express from 'express';
const router = express.Router();

router.get('/', (req, res) => res.json({ projects: [] }));
router.post('/', (req, res) => res.status(201).json({ message: 'Project created' }));

export default router;
