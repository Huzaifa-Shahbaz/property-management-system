import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/property-management');
    console.log('MongoDB Connected');
  } catch (err) {
    console.error('DB Connection Error:', err);
    process.exit(1);
  }
};