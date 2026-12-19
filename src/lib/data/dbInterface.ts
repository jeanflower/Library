// The one façade routes use to reach storage. MemoryDB implements it for
// local development and tests; RemoteDB will implement it for the cloud
// database. Routes never import either implementation directly: they call
// getDBInstance().

import type { Book, Member, NewBookInput } from "@/lib/interfaces/dataTypes";

export type DBResult<T> = { result: T; error?: undefined } | { result?: undefined; error: string };

export interface DBInterface {
  getBooks(): Promise<DBResult<Book[]>>;
  getBook(bookId: string): Promise<DBResult<Book | null>>;
  addBook(input: NewBookInput): Promise<DBResult<Book>>;
  deleteBook(bookId: string): Promise<DBResult<boolean>>;

  getMembers(): Promise<DBResult<Member[]>>;
}
