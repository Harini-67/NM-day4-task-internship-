import React, { useEffect, useState } from "react";
import { getBooks, addBook, deleteBook } from "./api";

function Books() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const loadBooks = async () => {
    const data = await getBooks();
    setBooks(data);
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const handleAdd = async () => {
    await addBook({ title, author });
    setTitle("");
    setAuthor("");
    loadBooks();
  };

  return (
    <div>
      <h2>📚 Library Management</h2>

      <input
        placeholder="Book Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="Author Name"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <button onClick={handleAdd}>Add Book</button>

      <ul>
        {books.map((book, index) => (
          <li key={index}>
            {book.title} - {book.author}
            <button onClick={() => deleteBook(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Books;