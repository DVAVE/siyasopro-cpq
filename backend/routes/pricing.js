import express from 'express';
import { calculatePrice, getPricingRules } from '../controllers/pricingController.js';

const router = express.Router();

router.post('/calculate', calculatePrice);
router.get('/rules', getPricingRules);

export default router;
