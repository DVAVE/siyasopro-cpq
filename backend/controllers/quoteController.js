import Quote from '../models/Quote.js';
import Product from '../models/Product.js';
import { calculatePrice } from '../utils/pricingEngine.js';

export const getQuote = async (req, res, next) => {
  try {
    // Try to find by _id first, then by quoteNumber
    let quote = await Quote.findById(req.params.id).populate('productId', 'name category');

    if (!quote) {
      quote = await Quote.findOne({ quoteNumber: req.params.id }).populate('productId', 'name category');
    }

    if (!quote) {
      return res.status(404).json({ error: 'Quote not found' });
    }

    res.json(quote);
  } catch (error) {
    next(error);
  }
};

export const downloadQuotePDF = async (req, res, next) => {
  try {
    // Try to find by _id first, then by quoteNumber
    let quote = await Quote.findById(req.params.id).populate('productId', 'name category');

    if (!quote) {
      quote = await Quote.findOne({ quoteNumber: req.params.id }).populate('productId', 'name category');
    }

    if (!quote) {
      return res.status(404).json({ error: 'Quote not found' });
    }

    // For now, return quote data
    // PDF generation will be handled by frontend with jsPDF
    res.json({
      message: 'Use jsPDF on frontend for PDF generation',
      quote,
    });
  } catch (error) {
    next(error);
  }
};

export const calculateQuotePrice = async (req, res, next) => {
  try {
    const { productId, selectedOptions } = req.body;

    if (!productId) {
      return res.status(400).json({ error: 'productId is required' });
    }

    // Fetch product from database
    const product = await Product.findOne({ name: productId });
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Calculate price using the pricing engine
    const pricingResult = calculatePrice(product, selectedOptions || {});

    // Return the pricing result
    res.json({
      totalPrice: pricingResult.finalPrice,
      breakdown: pricingResult.breakdown,
      modifiers: pricingResult.modifiers,
      basePrice: pricingResult.basePrice,
    });
  } catch (error) {
    next(error);
  }
};

export const saveQuote = async (req, res, next) => {
  try {
    const { productId, selectedOptions, totalPrice, quantity, customerInfo } = req.body;

    if (!productId || !selectedOptions || totalPrice === undefined) {
      return res.status(400).json({ error: 'productId, selectedOptions, and totalPrice are required' });
    }

    // Find the product to get the ObjectId
    let product;
    if (typeof productId === 'string' && productId.match(/^[0-9a-fA-F]{24}$/)) {
      // It's an ObjectId
      product = await Product.findById(productId);
    } else {
      // It's a product name
      product = await Product.findOne({ name: productId });
    }

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Generate unique quote number
    const timestamp = Date.now();
    const quoteNumber = `SQP-${timestamp}`;

    const quote = new Quote({
      quoteNumber,
      productId: product._id,
      selectedOptions,
      totalPrice,
      quantity: quantity || 1,
      customerInfo,
    });

    await quote.save();

    res.status(201).json({
      message: 'Quote saved successfully',
      quote: {
        _id: quote._id,
        quoteNumber: quote.quoteNumber,
        createdAt: quote.createdAt,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      // Duplicate key error
      next(new Error('Quote number already exists'));
    } else {
      next(error);
    }
  }
};

export const getAllQuotes = async (req, res, next) => {
  try {
    const quotes = await Quote.find()
      .populate('productId', 'name category')
      .sort({ createdAt: -1 })
      .limit(50); // Limit to prevent large responses

    res.json(quotes);
  } catch (error) {
    next(error);
  }
};
