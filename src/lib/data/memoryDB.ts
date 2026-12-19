// In-memory DBInterface for local development and tests.
//
// State lives on globalThis so every route handler in a `next dev` process
// sees the same data, even when Next.js reloads modules.

import type { Book, Member, NewBookInput } from "@/lib/interfaces/dataTypes";
import type { DBInterface, DBResult } from "./dbInterface";
import { SEED_BOOKS, SEED_MEMBERS } from "./seedData";

interface MemoryState {
  books: Book[];
  members: Member[];
  nextBookNumber: number;
}

const STATE_KEY = "__libraryMemoryDBState";

function freshState(): MemoryState {
  return {
    books: SEED_BOOKS.map((b) => ({ ...b })),
    members: SEED_MEMBERS.map((m) => ({ ...m })),
    nextBookNumber: SEED_BOOKS.length + 1,
  };
}

function state(): MemoryState {
  const g = globalThis as unknown as Record<string, MemoryState | undefined>;
  if (!g[STATE_KEY]) {
    g[STATE_KEY] = freshState();
  }
  return g[STATE_KEY]!;
}

export function resetMemoryDB(): void {
  (globalThis as unknown as Record<string, MemoryState>)[STATE_KEY] = freshState();
}

export class MemoryDB implements DBInterface {
  async getBooks(): Promise<DBResult<Book[]>> {
    const books = [...state().books].sort((a, b) => a.title.localeCompare(b.title));
    return { result: books.map((b) => ({ ...b })) };
  }

  async getBook(bookId: string): Promise<DBResult<Book | null>> {
    const book = state().books.find((b) => b.id === bookId);
    return { result: book ? { ...book } : null };
  }

  async addBook(input: NewBookInput): Promise<DBResult<Book>> {
    const s = state();
    if (s.books.some((b) => b.isbn === input.isbn)) {
      return { error: `a book with ISBN ${input.isbn} already exists` };
    }
    const book: Book = { id: `b-${String(s.nextBookNumber).padStart(3, "0")}`, ...input };
    s.nextBookNumber += 1;
    s.books.push(book);
    return { result: { ...book } };
  }

  async deleteBook(bookId: string): Promise<DBResult<boolean>> {
    const s = state();
    const before = s.books.length;
    s.books = s.books.filter((b) => b.id !== bookId);
    return { result: s.books.length < before };
  }

  async getMembers(): Promise<DBResult<Member[]>> {
    return { result: state().members.map((m) => ({ ...m })) };
  }
}
