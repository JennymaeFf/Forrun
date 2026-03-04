import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'indabest_crave_corner',
  connectionLimit: 5,
  waitForConnections: true,
  queueLimit: 0,
});

export async function query(sql: string, params: any[] = []): Promise<any> {
  const [results] = await pool.execute(sql, params);
  return results;
}

if (process.env.NODE_ENV === 'production') {
  process.on('SIGTERM', () => pool.end());
}
