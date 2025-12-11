import { Router } from 'express';
import myListRoutes from './mylist.routes';

const router = Router();

// Health check endpoint
router.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// My List API routes
router.use('/list', myListRoutes);

export default router;
