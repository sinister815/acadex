import dns from 'node:dns';
import mongoose from 'mongoose';
import { env } from './env.js';

// Fixes DNS SRV lookup issues on some Windows networks
if (dns.setDefaultResultOrder) {
  dns.setDefaultResultOrder('ipv4first');
}

export const connectDB = async () => {
  if (!env.mongodbUri) {
    throw new Error('MONGODB_URI is not defined in environment variables');
  }

  mongoose.set('strictQuery', true);

  try {
    await mongoose.connect(env.mongodbUri, {
      serverSelectionTimeoutMS: 15000,
    });
    console.log(`MongoDB connected: ${mongoose.connection.host}`);
  } catch (error) {
    console.error('\nMongoDB connection failed:', error.message);
    console.error(`
Checklist:
  1. Atlas → Network Access → Add IP → 0.0.0.0/0 (dev) or your current IP
  2. Atlas → Database Access → user password matches MONGODB_URI
  3. URI ends with /smart-notes?retryWrites=true&w=majority
  4. Try disabling VPN / switch DNS to 8.8.8.8
  5. In Atlas → Connect → Drivers → copy fresh connection string
`);
    throw error;
  }
};

mongoose.connection.on('disconnected', () => {
  console.warn('MongoDB disconnected');
});
