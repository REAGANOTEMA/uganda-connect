import express from 'express';
const router = express.Router();

router.get('/engagement', (req, res) => res.json({ engagement: [] }));
router.get('/trending', (req, res) => res.json({ trending: [] }));

export default router;
