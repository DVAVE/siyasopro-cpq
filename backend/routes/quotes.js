import express from 'express';
import { getQuote, downloadQuotePDF, calculateQuotePrice, saveQuote, getAllQuotes } from '../controllers/quoteController.js';

const router = express.Router();

router.post('/calculate', calculateQuotePrice);
router.post('/save', saveQuote);
router.get('/', getAllQuotes);
router.get('/:id', getQuote);
router.get('/:id/pdf', downloadQuotePDF);

export default router;
