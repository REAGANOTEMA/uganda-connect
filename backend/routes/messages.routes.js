import express from 'express';
const router = express.Router();

router.get('/:user', (req, res) => res.json({ messages: [] }));
router.post('/send', (req, res) => res.status(201).json({ message: 'Message sent' }));

export default router;
