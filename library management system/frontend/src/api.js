const API_URL = "http://localhost:5000";

export const getBooks = async () => {
  const res = await fetch(`${API_URL}/books`);
  return res.json();
};

export const addBook = async (book) => {
  await fetch(`${API_URL}/books`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(book),
  });
};

export const deleteBook = async (id) => {
  await fetch(`${API_URL}/books/${id}`, {
    method: "DELETE",
  });
};