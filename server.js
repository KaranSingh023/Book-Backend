require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./db/db.connect');
const Books = require('./models/book.model');

const app = express();
app.use(express.json());
app.use(cors());

connectDB();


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
app.get('/books', async (req, res) => {
  try {
    const books = await Books.find();
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
app.get('/books/top-likes', async (req, res) => {
  try {
    const books = await Books.find({ likes: { $gt: 10000 } }).sort({ likes: -1 });
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// GET books by category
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
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));