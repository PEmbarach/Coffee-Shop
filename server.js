// Load the express module and the database connection pool.
import express from 'express';
import { getAllProducts } from './products.js';

// Create the application and choose a port.
const app = express();

// Use EJS as the view engine for rendering templates.
app.set('view engine', 'ejs');
const PORT = 3000;

// Send any file in the public folder that a browser asks for.
app.use(express.static('public'));

// Define the route to retrieve and display all products.
app.get('/products', (req, res) => {
  getAllProducts((err, products) => {
    if (err) {
      console.error('Error retrieving products from the database:', err);
      res.status(500).render('error', { 
        title: 'Database Error',
        message: 'Error retrieving products from the database.' 
      });
      return;
    }
    res.render('products', { products });
  });
});

// Start the server and listen on the specified port.
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});