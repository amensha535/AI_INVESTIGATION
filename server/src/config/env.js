import dotenv from 'dotenv';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';
const serverRoot=resolve(dirname(fileURLToPath(import.meta.url)),'../..');
dotenv.config({path:resolve(serverRoot,'.env')});
const schema = z.object({ MONGODB_URI:z.string().min(1), GEMINI_API_KEY:z.string().min(1), GEMINI_MODEL:z.string().default('gemini-3.5-flash'), PORT:z.coerce.number().default(5001), CLIENT_URL:z.string().url(), NODE_ENV:z.enum(['development','test','production']).default('development'), SESSION_SECRET:z.string().min(32) });
export const env = schema.parse(process.env);
