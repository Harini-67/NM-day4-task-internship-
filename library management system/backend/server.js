const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let books = [];

app.get("/books", (req, res) => {
  res.json(books);
});

app.post("/books", (req, res) => {
  const book = req.body;
  books.push(book);
  res.json({ message: "Book added successfully" });
});

app.delete("/books/:id", (req, res) => {
  const id = req.params.id;
  books = books.filter((_, index) => index != id);
  res.json({ message: "Book deleted" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});