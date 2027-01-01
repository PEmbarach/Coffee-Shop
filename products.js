// Every query about products lives here, so the routes hold no SQL
import { pool } from './config/db.js';

// Get all products from the database and return them as an array of objects.
export function getAllProducts(callback) {
  pool.query('SELECT * FROM products', (err, rows) => {
    callback(err, rows);
  });
}

// Get one product by its ID from the database and return it as an object.
export function getProductById(id, callback) {
  pool.query('SELECT * FROM products WHERE id = ?', [id], (err, rows) => {
    if (err) {
      callback(err);
      return;
    }
    callback(null, rows[0]);
  });
}