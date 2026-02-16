import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

// Default to local if .env is not loaded or variable not set
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/Ecommerce';

const clearData = async () => {
  try {
    const conn = await mongoose.connect(MONGO_URI);
    console.log(`🔌 MongoDB Connected: ${conn.connection.host}`);

    // Get all collections in the database
    const collections = await mongoose.connection.db.collections();

    if (collections.length === 0) {
      console.log('Database is already empty.');
    } else {
      for (const collection of collections) {
        // Delete all documents in the collection
        await collection.deleteMany({});
        console.log(`🗑️  Cleared collection: ${collection.collectionName}`);
      }
      console.log('✅ All data destroyed!');
    }
    process.exit();
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

clearData();