import express from 'express';
import { getProducts, getProduct, calculateProductPrice } from '../controllers/productController.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProduct);
router.post('/calculate-price', calculateProductPrice);

export default router;
