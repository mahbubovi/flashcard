import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 3 });
let ready;

// Creates the table on first use, so there is no separate migration step.
export async function query(sql, params) {
  ready ??= pool.query(`
    CREATE TABLE IF NOT EXISTS cards (
      id        SERIAL PRIMARY KEY,
      device_id TEXT NOT NULL,
      question  TEXT NOT NULL,
      answer    TEXT NOT NULL
    )`).catch((e) => { ready = undefined; throw e; });
  await ready;
  return pool.query(sql, params);
}
