const mongoose = require('mongoose');
const Item = require('../models/Item');
require('dotenv').config();

const items = [
  { name: 'Laptop', description: 'High-performance laptop', price: 82999 },
  { name: 'Smartphone', description: 'Latest model smartphone', price: 58099 },
  { name: 'Headphones', description: 'Wireless noise-cancelling headphones', price: 16599 },
  { name: 'Keyboard', description: 'Mechanical gaming keyboard', price: 10789 },
  { name: 'Mouse', description: 'Wireless ergonomic mouse', price: 4149 },
  { name: 'Monitor', description: '27-inch 4K monitor', price: 33199 },
  { name: 'Webcam', description: 'HD webcam for video calls', price: 6639 },
  { name: 'USB Drive', description: '128GB USB 3.0 drive', price: 2074 }
];

async function seedItems() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/shoppingcart');
    console.log('Connected to MongoDB');

    // Clear existing items
    await Item.deleteMany({});
    console.log('Cleared existing items');

    // Insert new items
    await Item.insertMany(items);
    console.log(`Seeded ${items.length} items successfully`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding items:', error);
    process.exit(1);
  }
}

seedItems();
