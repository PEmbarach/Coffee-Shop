// Load the Express package from node_modules.
import express from 'express';

// Create the application and choose a port.
const app = express();

// Use EJS as the view engine for rendering templates.
app.set('view engine', 'ejs');
const PORT = 3000;

// Send any file in the public folder that a browser asks for.
app.use(express.static('public'));

// Define a route for the root URL that renders the index template.
app.get('/', (req, res) => {
    res.render('index');
});

// Start the server and listen on the specified port.
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});