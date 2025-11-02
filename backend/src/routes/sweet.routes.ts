import { Router } from 'express';
import { SweetController } from '../controllers/sweet.controller';
import { authMiddleware, adminMiddleware } from '../middleware/auth.middleware';

const router = Router();
const sweetController = new SweetController();

router.post('/', authMiddleware, (req, res) => sweetController.createSweet(req, res));
router.get('/', authMiddleware, (req, res) => sweetController.getAllSweets(req, res));
router.get('/search', authMiddleware, (req, res) => sweetController.searchSweets(req, res));
router.put('/:id', authMiddleware, (req, res) => sweetController.updateSweet(req, res));
router.delete('/:id', authMiddleware, adminMiddleware, (req, res) => sweetController.deleteSweet(req, res));
router.post('/:id/purchase', authMiddleware, (req, res) => sweetController.purchaseSweet(req, res));
router.post('/:id/restock', authMiddleware, adminMiddleware, (req, res) => sweetController.restockSweet(req, res));

export default router;
