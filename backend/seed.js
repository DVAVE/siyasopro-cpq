/**
 * seed.js - Populate MongoDB with sample data
 * Run from backend folder: node seed.js
 */

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

// Sample Products with flexible options
const sampleProducts = [
  {
    name: 'Wooden Chair',
    category: 'furniture',
    basePrice: 250,
    imageUrl: 'https://via.placeholder.com/300x300?text=Wooden+Chair',
    options: [
      {
        optionName: 'Size',
        choices: [
          { value: 'Small', priceModifier: 0 },
          { value: 'Medium', priceModifier: 50 },
          { value: 'Large', priceModifier: 100 },
        ],
      },
      {
        optionName: 'Wood Type',
        choices: [
          { value: 'Pine', priceModifier: 0 },
          { value: 'Oak', priceModifier: 150 },
          { value: 'Mahogany', priceModifier: 300 },
          { value: 'Walnut', priceModifier: 350 },
        ],
      },
      {
        optionName: 'Cushion',
        choices: [
          { value: 'None', priceModifier: 0 },
          { value: 'Fabric Cushion', priceModifier: 75 },
          { value: 'Leather Cushion', priceModifier: 150 },
        ],
      },
    ],
  },
  {
    name: 'Steel Gate',
    category: 'metalwork',
    basePrice: 800,
    imageUrl: 'https://via.placeholder.com/300x300?text=Steel+Gate',
    options: [
      {
        optionName: 'Width',
        choices: [
          { value: '3ft', priceModifier: 0 },
          { value: '4ft', priceModifier: 200 },
          { value: '6ft', priceModifier: 400 },
          { value: '8ft', priceModifier: 600 },
        ],
      },
      {
        optionName: 'Height',
        choices: [
          { value: '4ft', priceModifier: 0 },
          { value: '5ft', priceModifier: 150 },
          { value: '6ft', priceModifier: 250 },
          { value: '7ft', priceModifier: 350 },
        ],
      },
      {
        optionName: 'Lock Type',
        choices: [
          { value: 'Basic Latch', priceModifier: 0 },
          { value: 'Padlock Compatible', priceModifier: 100 },
          { value: 'Electronic Lock', priceModifier: 500 },
        ],
      },
    ],
  },
  {
    name: 'Custom T-shirt',
    category: 'textiles',
    basePrice: 25,
    imageUrl: 'https://via.placeholder.com/300x300?text=Custom+T-shirt',
    options: [
      {
        optionName: 'Size',
        choices: [
          { value: 'XS', priceModifier: 0 },
          { value: 'S', priceModifier: 0 },
          { value: 'M', priceModifier: 0 },
          { value: 'L', priceModifier: 5 },
          { value: 'XL', priceModifier: 10 },
          { value: 'XXL', priceModifier: 15 },
        ],
      },
      {
        optionName: 'Colour',
        choices: [
          { value: 'White', priceModifier: 0 },
          { value: 'Black', priceModifier: 2 },
          { value: 'Red', priceModifier: 3 },
          { value: 'Blue', priceModifier: 3 },
          { value: 'Custom Colour', priceModifier: 8 },
        ],
      },
      {
        optionName: 'Print Type',
        choices: [
          { value: 'No Print', priceModifier: 0 },
          { value: 'Screen Print', priceModifier: 10 },
          { value: 'Embroidery', priceModifier: 20 },
          { value: 'Full Sublimation', priceModifier: 25 },
        ],
      },
    ],
  },
];

async function seedDatabase() {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/siyasopro';
    await mongoose.connect(uri);
    console.log('✓ Connected to MongoDB');

    // Clear existing data
    await Product.deleteMany({});
    console.log('✓ Cleared database');

    // Insert sample products
    const createdProducts = await Product.insertMany(sampleProducts);
    console.log(`✓ Inserted ${createdProducts.length} sample products`);

    console.log('\n✅ Database seeding complete!');
    console.log('\nProducts:');
    createdProducts.forEach((p) => {
      console.log(`\n  📦 ${p.name} (${p.category})`);
      console.log(`     Base Price: $${p.basePrice}`);
      console.log(`     Options:`);
      p.options.forEach((opt) => {
        console.log(`       - ${opt.optionName}: ${opt.choices.map((c) => c.value).join(', ')}`);
      });
    });

    await mongoose.connection.close();
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
}

seedDatabase();
