const express = require('express');
const db = require('../db');
const router = express.Router();

// 📌 Get all books
router.get('/books', async (req, res) => {
    try {
        const [books] = await db.query('SELECT * FROM books');
        res.json(books);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 📌 Add a new book
router.post('/add-book', async (req, res) => {
    const { title, author, genre, published_year } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO books (title, author, genre, published_year, available) VALUES (?, ?, ?, ?, ?)',
            [title, author, genre, published_year, true]
        );
        res.json({ success: true, message: 'Book added successfully!', bookId: result.insertId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
