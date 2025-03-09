const express = require('express');
const db = require('./db'); // MySQL connection
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// 🟢 Ensure initial books exist in the database
async function ensureInitialBooks() {
    try {
        const [books] = await db.query('SELECT COUNT(*) AS count FROM books');
        if (books[0].count === 0) {
            console.log("Adding initial books...");
            await db.query(`
                INSERT INTO books (title, author, genre, published_year, available) VALUES 
                ('The Great Gatsby', 'F. Scott Fitzgerald', 'Classic', 1925, true),
                ('To Kill a Mockingbird', 'Harper Lee', 'Fiction', 1960, true),
                ('1984', 'George Orwell', 'Dystopian', 1949, true),
                ('Moby Dick', 'Herman Melville', 'Adventure', 1851, true);
            `);
            console.log("Initial books added.");
        }
    } catch (error) {
        console.error("Error ensuring initial books:", error);
    }
}

// 🟡 Route to fetch books
app.get('/books', async (req, res) => {
    try {
        const [books] = await db.query('SELECT * FROM books');
        res.json(books);
    } catch (error) {
        res.status(500).json({ success: false, message: 'Database error', error });
    }
});

// 🟠 Route to add a new book
app.post('/add-book', async (req, res) => {
    const { title, author, genre, published_year } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO books (title, author, genre, published_year, available) VALUES (?, ?, ?, ?, ?)',
            [title, author, genre, published_year, true]
        );
        res.json({ success: true, message: 'Book added successfully!', bookId: result.insertId });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Database error', error });
    }
});

// 🟣 Start server & ensure initial books
app.listen(5000, async () => {
    console.log('Server running on port 5000');
    await ensureInitialBooks();
});
