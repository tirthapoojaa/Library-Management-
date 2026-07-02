import { useEffect, useState } from "react";
import axios from "axios";
import BookCard from "./BookCard";

function BookList() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [posting, setPosting] = useState(false);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("");

  const [searchAuthor, setSearchAuthor] = useState("");
  const [errors, setErrors] = useState({});
  const [emptyMessage, setEmptyMessage] = useState("");

  const fetchBooks = () => {
    setLoading(true);
    setEmptyMessage("");

    axios
      .get("http://localhost:8080/books")
      .then((response) => {
        setBooks(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching books:", error);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    setPosting(true);
    setErrors({});

    const newBook = {
      title,
      author,
      year: Number(year),
    };

    axios
      .post("http://localhost:8080/books", newBook)
      .then(() => {
        setTitle("");
        setAuthor("");
        setYear("");
        setErrors({});
        fetchBooks();
      })
      .catch((error) => {
        if (error.response && error.response.status === 400) {
          setErrors(error.response.data);
        } else {
          console.error("Error adding book:", error);
        }
      })
      .finally(() => {
        setPosting(false);
      });
  };

  const handleSearch = () => {
    if (searchAuthor.trim() === "") {
      fetchBooks();
      return;
    }

    setLoading(true);
    setEmptyMessage("");

    axios
      .get(`http://localhost:8080/books/search?author=${searchAuthor}`)
      .then((response) => {
        setBooks(response.data);
        setLoading(false);
      })
      .catch((error) => {
        if (error.response && error.response.status === 404) {
          setBooks([]);
          setEmptyMessage("No books found for this author. Try another search.");
        } else {
          console.error("Error searching books:", error);
        }

        setLoading(false);
      });
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="book-form">
        <h2>Add Book</h2>

        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {errors.title && <p className="error">{errors.title}</p>}

        <input
          type="text"
          placeholder="Enter author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        {errors.author && <p className="error">{errors.author}</p>}

        <input
          type="number"
          placeholder="Enter year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
        {errors.year && <p className="error">{errors.year}</p>}

        <button type="submit" disabled={posting}>
          {posting ? "Adding..." : "Add Book"}
        </button>

        {posting && <p className="spinner">Saving book...</p>}
      </form>

      <div className="search-box">
        <h2>Search by Author</h2>

        <input
          type="text"
          placeholder="Enter author name"
          value={searchAuthor}
          onChange={(e) => setSearchAuthor(e.target.value)}
        />

        <button onClick={handleSearch}>Search</button>
        <button onClick={fetchBooks}>Show All</button>
      </div>

      <h2>Book List</h2>

      {loading ? (
        <p>Loading books...</p>
      ) : emptyMessage ? (
        <p className="empty-message">{emptyMessage}</p>
      ) : (
        <div>
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}

export default BookList;