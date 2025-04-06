import { drizzle } from "drizzle-orm/neon-serverless";
import { neonConfig, Pool } from '@neondatabase/serverless';
import * as schema from "../shared/schema";

// Fix for timeout issues in serverless environments
neonConfig.fetchConnectionCache = true;

// Set up the database connection
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
export const db = drizzle(pool, { schema });