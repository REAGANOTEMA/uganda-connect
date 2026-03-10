import express from 'express';
const router = express.Router();

// placeholder comment routes
router.get('/:postId', (req, res) => res.json({ comments: [] }));

export default router;
