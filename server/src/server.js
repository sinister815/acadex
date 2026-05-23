import app from './app.js';
import { env } from './config/env.js';
import { connectDB } from './config/db.js';
import { configureCloudinary } from './config/cloudinary.js';

const start = async () => {
  try {
    await connectDB();
    configureCloudinary();

    app.listen(env.port, () => {
      console.log(`Server running on port ${env.port} [${env.nodeEnv}]`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

start();
