import { createContext, useState, useEffect, useCallback } from "react";

export const BookContext = createContext();

export default function BookProvider({ children }) {
  const [books, setBooks] = useState([]);
  const [notifications, setNotifications] = useState([]);

  const addNotification = useCallback((message, type = "success") => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3000);
  }, []);

  // Fetch books from the backend
  const fetchBooks = useCallback(async () => {
    try {
      const response = await fetch('/api/books');
      const data = await response.json();
      setBooks(data);
    } catch (error) {
      console.error('Error fetching books:', error);
      addNotification("Failed to load books from server.", "error");
    }
  }, [addNotification]);

  useEffect(() => {
    // Check for existing LocalStorage data to migrate to SQLite
    const localData = JSON.parse(localStorage.getItem("books"));
    if (localData && localData.length > 0) {
      // Simple migration: Send each local book to the server
      const migrate = async () => {
        for (const book of localData) {
          try {
            await fetch('/api/books', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(book),
            });
          } catch (e) { console.error('Migration error:', e); }
        }
        localStorage.removeItem("books"); // Clear LocalStorage after migration
        fetchBooks(); // Refresh list
      };
      migrate();
    } else {
      fetchBooks();
    }
  }, [fetchBooks]);

  const addBook = async (book) => {
    try {
      const response = await fetch('/api/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(book),
      });
      const newBook = await response.json();
      setBooks(prev => [...prev, newBook]);
      addNotification(`"${book.title}" added to database!`);
    } catch (error) {
      addNotification("Failed to add book.", "error");
    }
  };

  const updateBook = async (updatedBook) => {
    try {
      await fetch(`/api/books/${updatedBook.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedBook),
      });
      setBooks(prev =>
        prev.map(b => (b.id === updatedBook.id ? updatedBook : b))
      );
      addNotification(`"${updatedBook.title}" updated!`);
    } catch (error) {
      addNotification("Failed to update book.", "error");
    }
  };

  const deleteBook = async (id) => {
    try {
      const bookToDelete = books.find(b => b.id === id);
      await fetch(`/api/books/${id}`, { method: 'DELETE' });
      setBooks(prev => prev.filter(b => b.id !== id));
      addNotification(`"${bookToDelete?.title}" deleted.`, "info");
    } catch (error) {
      addNotification("Failed to delete book.", "error");
    }
  };

  const toggleStatus = async (id, borrowerData = {}) => {
    const book = books.find(b => b.id === id);
    if (!book) return;

    const isReturning = book.status === "Issued";
    const updatedBook = {
      ...book,
      status: isReturning ? "Available" : "Issued",
      borrower: isReturning ? "" : (borrowerData.name || "Unknown"),
      dueDate: isReturning ? "" : (borrowerData.dueDate || "")
    };

    try {
      await fetch(`/api/books/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedBook),
      });
      setBooks(prev =>
        prev.map(b => (b.id === id ? updatedBook : b))
      );
      addNotification(
        `Book ${isReturning ? "returned" : "issued"} successfully!`
      );
    } catch (error) {
      addNotification("Failed to change book status.", "error");
    }
  };

  return (
    <BookContext.Provider
      value={{
        books,
        addBook,
        deleteBook,
        toggleStatus,
        updateBook,
        notifications,
        addNotification
      }}
    >
      {children}
    </BookContext.Provider>
  );
}
