require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./db/db.connect');
const Books = require('./models/book.model');

const app = express();
app.use(express.json());
app.use(cors());

connectDB();

// 1. GET all books
app.get('/books', async (req, res) => {
  try {
    const books = await Books.find();
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 2. GET bestselling
app.get('/books/bestselling', async (req, res) => {
  try {
    const books = await Books.find({
      rating: { $gt: 4.6 },
      likes: { $gt: 90000 }
    });
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 3. GET top likes
app.get('/books/top-likes', async (req, res) => {
  try {
    const books = await Books.find({ likes: { $gt: 100000 } }).sort({ likes: -1 });
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 4. GET search

// 4. GET search — REWRITTEN TO NEVER CRASH (FIXES 500 ERROR)
app.get('/books/search', async (req, res) => {
  try {
    const rawQuery = req.query.query;

    // Guard Clause: If someone hits search with absolutely nothing, send clean empty array
    if (!rawQuery || String(rawQuery).trim() === '') {
      return res.status(200).json([]);
    }

    const cleanQuery = String(rawQuery).trim();

    
    const searchRegex = new RegExp(cleanQuery, 'i'); 

    const books = await Books.find({
      $or: [
        { name: { $regex: searchRegex } },
        { author: { $regex: searchRegex } },
        { type: { $regex: searchRegex } }
      ]
    });

    res.status(200).json(books);
  } catch (error) {
    console.error("Database search breakdown:", error); // Logs the exact issue to your server console terminal
    res.status(500).json({ message: error.message });
  }
});
// 5. GET books by category
app.get('/books/category/:type', async (req, res) => {
  try {
    const { type } = req.params;
    const books = await Books.find({ type: type.toLowerCase() });

    if (books.length === 0) {
      return res.status(404).json({ message: `No books found for category: ${type}` });
    }

    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// GET Top Rated Books (Rating > 4.7)
app.get('/books/top-rated', async (req, res) => {
  try {
    
    const topRatedBooks = await Books.find({ rating: { $gt: 4.7 } })
      .sort({ rating: -1 }); 

    if (topRatedBooks.length === 0) {
      return res.status(404).json({ message: "No books found with a rating above 4.7" });
    }

    res.status(200).json(topRatedBooks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// 6. GET single book by id — always last
app.get('/books/:id', async (req, res) => {
  try {
    const book = await Books.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

const PORT = process.env.PORT || 3000;
if (process.env.VERCEL !== '1') {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;