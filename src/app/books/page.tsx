"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { postApi } from "@/lib/client/apiClient";
import type { Book, BooksPageData } from "@/lib/interfaces/dataTypes";

export default function BooksPage() {
  const [data, setData] = useState<BooksPageData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await postApi<BooksPageData>("getBooks");
    if (res.error) {
      setError(res.error.message);
      setData(null);
    } else {
      setError(null);
      setData(res.result);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function onAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const res = await postApi<Book>("addBook", {
      book: {
        title: form.get("title"),
        author: form.get("author"),
        isbn: form.get("isbn"),
        totalCopies: Number(form.get("totalCopies")),
      },
    });
    if (res.error) {
      setError(res.error.message);
      return;
    }
    formEl.reset();
    await load();
  }

  async function onDelete(bookId: string) {
    const res = await postApi<{ deletedId: string }>("deleteBook", { bookId });
    if (res.error) {
      setError(res.error.message);
      return;
    }
    await load();
  }

  return (
    <>
      <h1>Books</h1>
      {error && <p className="error" data-cy="books-error">{error}</p>}
      {data && (
        <>
          <table data-cy="books-table">
            <thead>
              <tr><th>Title</th><th>Author</th><th>ISBN</th><th>Copies</th>{data.canEdit && <th />}</tr>
            </thead>
            <tbody>
              {data.books.map((b) => (
                <tr key={b.id} data-cy="book-row">
                  <td>{b.title}</td>
                  <td>{b.author}</td>
                  <td>{b.isbn}</td>
                  <td>{b.totalCopies}</td>
                  {data.canEdit && (
                    <td>
                      <button data-cy={`delete-${b.id}`} onClick={() => onDelete(b.id)}>Delete</button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          {data.canEdit && (
            <form onSubmit={onAdd} data-cy="add-book-form">
              <input name="title" placeholder="Title" required />
              <input name="author" placeholder="Author" required />
              <input name="isbn" placeholder="ISBN (13 digits)" required />
              <input name="totalCopies" type="number" min={1} defaultValue={1} required />
              <button type="submit">Add book</button>
            </form>
          )}
        </>
      )}
    </>
  );
}
