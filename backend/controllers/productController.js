import Product from '../models/Product.js';
import { calculatePrice } from '../utils/pricingEngine.js';

export const getProducts = async (req, res, next) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    next(error);
  }
};

export const getProduct = async (req, res, next) => {
  try {
    const product = await Product.findOne({ id: req.params.id });
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    next(error);
  }
};

export const calculateProductPrice = async (req, res, next) => {
  try {
    const { productId, quantity, options } = req.body;

    if (!productId || !quantity) {
      return res.status(400).json({ error: 'Missing required fields: productId, quantity' });
    }

    const pricing = calculatePrice(productId, quantity, options || {});
    res.json(pricing);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
