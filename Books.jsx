import { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import api from "../api";

const emptyForm = {
  title: "",
  author: "",
  isbn: "",
  published_year: "",
  total_copies: 1,
};

export default function Books() {
  const [books, setBooks] = useState([]);
  const [authorSearch, setAuthorSearch] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);

  async function fetchBooks(author) {
    setLoading(true);
    try {
      const params = author ? { author } : {};
      const response = await api.get("/books", { params });
      setBooks(response.data);
    } catch (err) {
      console.error("Failed to load books", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchBooks("");
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    fetchBooks(authorSearch);
  }

  async function handleAddBook(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      await api.post("/books", {
        title: form.title,
        author: form.author,
        isbn: form.isbn,
        published_year: parseInt(form.published_year, 10),
        total_copies: parseInt(form.total_copies, 10),
      });
      setSuccess("Book added successfully");
      setForm(emptyForm);
      fetchBooks(authorSearch);
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to add book");
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold text-library-800 mb-6">Books</h1>

      <form onSubmit={handleSearch} className="flex gap-3 mb-6">
        <div className="relative flex-1">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-library-400" />
          <input
            type="text"
            placeholder="Search by author..."
            value={authorSearch}
            onChange={(e) => setAuthorSearch(e.target.value)}
            className="w-full border border-library-200 rounded-md pl-10 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-library-400"
          />
        </div>
        <button
          type="submit"
          className="bg-library-600 text-white px-4 py-2 rounded-md hover:bg-library-700"
        >
          Search
        </button>
      </form>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-lg font-medium text-library-800 mb-4">Add New Book</h2>

        {error && (
          <div className="bg-red-50 text-red-700 border border-red-200 rounded-md p-3 mb-4 text-sm">
            {error}
          </div>
        )}
        {success && (
          <div className="bg-green-50 text-green-700 border border-green-200 rounded-md p-3 mb-4 text-sm">
            {success}
          </div>
        )}

        <form onSubmit={handleAddBook} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
            className="border border-library-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-library-400"
          />
          <input
            type="text"
            placeholder="Author"
            value={form.author}
            onChange={(e) => setForm({ ...form, author: e.target.value })}
            required
            className="border border-library-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-library-400"
          />
          <input
            type="text"
            placeholder="ISBN"
            value={form.isbn}
            onChange={(e) => setForm({ ...form, isbn: e.target.value })}
            required
            className="border border-library-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-library-400"
          />
          <input
            type="number"
            placeholder="Published Year"
            value={form.published_year}
            onChange={(e) => setForm({ ...form, published_year: e.target.value })}
            required
            className="border border-library-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-library-400"
          />
          <input
            type="number"
            placeholder="Total Copies"
            value={form.total_copies}
            onChange={(e) => setForm({ ...form, total_copies: e.target.value })}
            required
            min={1}
            className="border border-library-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-library-400"
          />
          <button
            type="submit"
            className="bg-library-600 text-white py-2 rounded-md hover:bg-library-700"
          >
            Add Book
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {loading ? (
          <p className="p-6 text-library-600">Loading books...</p>
        ) : books.length === 0 ? (
          <p className="p-6 text-library-600">No books found.</p>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-library-100 text-library-800">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Author</th>
                <th className="px-4 py-3">ISBN</th>
                <th className="px-4 py-3">Year</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Available</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book.id} className="border-t border-library-100">
                  <td className="px-4 py-3">{book.title}</td>
                  <td className="px-4 py-3">{book.author}</td>
                  <td className="px-4 py-3">{book.isbn}</td>
                  <td className="px-4 py-3">{book.published_year}</td>
                  <td className="px-4 py-3">{book.total_copies}</td>
                  <td className="px-4 py-3">{book.available_copies}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
