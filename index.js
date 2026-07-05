require('dotenv').config();
const connectDB = require("./db/db.connect");

const fs = require("fs") ;

const Books = require("./models/book.model")
connectDB();

const JsonData = fs.readFileSync(`Books.json`,"utf-8")

const BooksData = JSON.parse(JsonData)


async function SeedData() {
  try {
    await Books.deleteMany();
    await Books.insertMany(BooksData);
    console.log(`✅ Successfully seeded ${BooksData.length} books`);
  } catch (error) {
    console.error(`❌ Error seeding data: ${error.message}`);
  }
}

SeedData();

