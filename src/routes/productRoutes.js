import express from 'express';
import * as productController from '../controllers/productController.js';
import { verifyToken, verifyAdmin } from '../middlewares/userMiddleware.js';    

const router = express.Router();

router.get('/', productController.getAll);
router.get('/:id', productController.getById);
router.post('/',verifyToken, verifyAdmin, productController.create);
router.put('/:id', verifyToken, verifyAdmin, productController.update);
router.delete('/:id', verifyToken, verifyAdmin, productController.remove);

export default router;