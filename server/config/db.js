import mongoose from 'mongoose';

export let isDbConnected = false;

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    isDbConnected = true;
    console.log(`✓ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📦 Database: ${conn.connection.name}`);
  } catch (error) {
    isDbConnected = false;
    console.warn(`\n⚠️  MongoDB Atlas IP Access Notice:`);
    console.warn(`   ${error.message}`);
    console.warn(`   👉 Tip: In MongoDB Atlas dashboard -> 'Network Access' -> Click 'Add IP Address' -> Select 'Allow Access From Anywhere (0.0.0.0/0)'.`);
    console.warn(`   ✨ Backend server is running with In-Memory / Local fallback in the meantime.\n`);
  }
};

