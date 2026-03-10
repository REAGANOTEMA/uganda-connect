import express from 'express';
const router = express.Router();

router.get('/', (req, res) => res.json({ posts: [] }));
router.post('/', (req, res) => res.status(201).json({ message: 'Post created' }));
router.post('/:id/like', (req, res) => res.json({ message: 'Liked' }));
router.post('/:id/comment', (req, res) => res.json({ message: 'Comment added' }));

export default router;
