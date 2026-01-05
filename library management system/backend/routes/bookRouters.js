const express = require("express");
const router = express.Router();

let books = [];

router.get("/", (req, res) => {
  res.json(books);
});

router.post("/", (req, res) => {
  books.push(req.body);
  res.json("Book added");
});

module.exports = router;