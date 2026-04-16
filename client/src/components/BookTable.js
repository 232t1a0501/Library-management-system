import { useContext } from "react";
import { BookContext } from "../context/BookContext";

export default function BookTable({ books }) {
  const { deleteBook, issueBook, returnBook } = useContext(BookContext);

  return (
    <table border="1" cellPadding="10">
      <thead>
        <tr>
          <th>Title</th>
          <th>Author</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {books.map((b) => (
          <tr key={b.id}>
            <td>{b.title}</td>
            <td>{b.author}</td>
            <td>{b.status}</td>

            <td>
              {b.status === "Available" ? (
                <button onClick={() => issueBook(b.id)}>Issue</button>
              ) : (
                <button onClick={() => returnBook(b.id)}>Return</button>
              )}

              <button onClick={() => deleteBook(b.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}