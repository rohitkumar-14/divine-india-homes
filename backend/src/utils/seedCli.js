import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { runSeed } from './seed.js';

const force = process.argv.includes('--reset');

try {
  await connectDB({ skipAutoSeed: true });
  await runSeed({ forceResetContent: force });
  console.log('Database seed complete.');
  await mongoose.disconnect();
  process.exit(0);
} catch (error) {
  console.error('Seed failed:', error);
  process.exit(1);
}
