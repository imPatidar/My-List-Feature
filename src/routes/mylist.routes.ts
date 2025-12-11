import { Router } from 'express';
import { myListController } from '../controllers';
import { authMiddleware } from '../middleware';

const router = Router();
router.use(authMiddleware);

router.post('/', (req, res, next) => myListController.addToList(req, res, next));
router.delete('/:contentId', (req, res, next) => myListController.removeFromList(req, res, next));
router.get('/', (req, res, next) => myListController.getList(req, res, next));

export default router;
