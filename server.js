const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();

app.use(express.json());
app.use(cors());


// Get products
app.get('/api/products', async (req, res) => {

    try {

        const result = await pool.query(
            'SELECT * FROM products ORDER BY id'
        );

        res.json(result.rows);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: 'Database error'
        });
    }
});


// Get products by category
app.get('/api/products/category/:category', async (req, res) => {

    try {

        const category = req.params.category;

        const result = await pool.query(
            'SELECT * FROM products WHERE LOWER(category) = LOWER($1)',
            [category]
        );

        res.json(result.rows);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: 'Database error'
        });
    }
});


// Start server
app.listen(5000, () => {

    console.log('Server running on http://localhost:5000');

});