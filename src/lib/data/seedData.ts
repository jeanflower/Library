// Seed data for local development, unit tests and Cypress. MemoryDB starts
// from a fresh copy of this every time it is reset.

import type { Book, Member } from "@/lib/interfaces/dataTypes";

export const SEED_BOOKS: readonly Book[] = [
  { id: "b-001", title: "The Left Hand of Darkness", author: "Ursula K. Le Guin", isbn: "9780441478125", totalCopies: 2 },
  { id: "b-002", title: "Middlemarch", author: "George Eliot", isbn: "9780141439549", totalCopies: 1 },
  { id: "b-003", title: "Things Fall Apart", author: "Chinua Achebe", isbn: "9780385474542", totalCopies: 3 },
  { id: "b-004", title: "The Remains of the Day", author: "Kazuo Ishiguro", isbn: "9780679731726", totalCopies: 1 },
];

export const SEED_MEMBERS: readonly Member[] = [
  { id: "m-001", name: "Priya Shah", email: "priya@example.test", joinedAt: "2025-03-02" },
  { id: "m-002", name: "Tom Okafor", email: "tom@example.test", joinedAt: "2025-07-19" },
  { id: "m-003", name: "Hana Sato", email: "hana@example.test", joinedAt: "2026-01-11" },
];
