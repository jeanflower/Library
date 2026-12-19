// Shared domain types, used by both the UI and the API routes.

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  totalCopies: number;
}

export interface NewBookInput {
  title: string;
  author: string;
  isbn: string;
  totalCopies: number;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  joinedAt: string; // ISO date
}

export interface BooksPageData {
  books: Book[];
  canEdit: boolean;
}
