import { env } from './config/env.js';
import { connectDatabase } from './config/db.js';
import app from './app.js';
try {
  await connectDatabase(env.MONGODB_URI);
  app.listen(env.PORT,()=>console.log(`Mystery Room API listening on ${env.PORT}`));
} catch (error) {
  const reason = String(error?.message || error?.name || 'Unknown connection error')
    .replace(/mongodb(?:\+srv)?:\/\/\S+/gi, '<redacted MongoDB URI>')
    .slice(0, 700);
  console.error(`MongoDB connection failed: ${reason}`);
  console.error('Check that the MongoDB URI is correct, Atlas allows this network IP, and the database user can connect.');
  process.exitCode=1;
}
