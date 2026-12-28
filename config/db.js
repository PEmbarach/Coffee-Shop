// The connection pool, shared by every module that needs it
import mysql from 'mysql2';

// A pool keeps connections ready and replaces any that drop
export const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'G00473364',
  port: 3306,   
});
