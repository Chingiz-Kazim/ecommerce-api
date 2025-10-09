import express from 'express';
import * as orderController from '../controllers/orderController.js';
import { verifyToken, verifyAdmin } from '../middlewares/userMiddleware.js';    

const router = express.Router();

router.post('/', verifyToken, orderController.makeOrder);
router.get('/:id', verifyToken, orderController.getMyOrders);
router.get('/',verifyToken, verifyAdmin, orderController.getOrdersForAdmin);
router.put('/:id', verifyToken, verifyAdmin, orderController.changeOrderStatus);

export default router;