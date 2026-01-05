import dotenv from 'dotenv';
dotenv.config();

import app from './app';
import { connectDatabase } from './config/database';
import { startWorkers } from './config/queue';

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDatabase();
    
    // Start BullMQ workers (optional - only if Redis is available)
    if (process.env.REDIS_URL) {
      try {
        await startWorkers();
      } catch (error) {
        console.warn('⚠️  Redis not available, skipping job workers');
      }
    }
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();