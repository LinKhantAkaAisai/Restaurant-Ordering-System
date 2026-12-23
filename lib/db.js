import { Pool } from 'pg'

export const pool = globalThis.pgPool ?? (globalThis.pgPool = new Pool({ connectionString: process.env.DATABASE_URL }))
export const query = async (sql, params) => (await pool.query(sql, params)).rows