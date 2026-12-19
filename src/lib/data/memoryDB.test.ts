import { beforeEach, describe, expect, it } from "vitest";
import { MemoryDB, resetMemoryDB } from "./memoryDB";
import { SEED_BOOKS } from "./seedData";

const db = new MemoryDB();

beforeEach(() => {
  resetMemoryDB();
});

describe("MemoryDB books", () => {
  it("returns the seeded books sorted by title", async () => {
    const { result } = await db.getBooks();
    expect(result).toHaveLength(SEED_BOOKS.length);
    expect(result!.map((b) => b.title)).toEqual([...result!.map((b) => b.title)].sort());
  });

  it("adds a book with a new id", async () => {
    const { result } = await db.addBook({ title: "Kindred", author: "Octavia E. Butler", isbn: "9780807083697", totalCopies: 1 });
    expect(result!.id).toBe("b-005");
    expect((await db.getBook("b-005")).result?.title).toBe("Kindred");
  });

  it("refuses a duplicate ISBN", async () => {
    const res = await db.addBook({ title: "Copy", author: "Someone", isbn: SEED_BOOKS[0].isbn, totalCopies: 1 });
    expect(res.error).toMatch(/already exists/);
  });

  it("deletes a book and reports whether anything was removed", async () => {
    expect((await db.deleteBook("b-001")).result).toBe(true);
    expect((await db.deleteBook("b-001")).result).toBe(false);
  });

  it("does not let callers mutate stored rows through returned objects", async () => {
    const { result } = await db.getBooks();
    result![0].title = "changed";
    const again = await db.getBooks();
    expect(again.result![0].title).not.toBe("changed");
  });
});

describe("MemoryDB members", () => {
  it("returns the seeded members", async () => {
    expect((await db.getMembers()).result).toHaveLength(3);
  });
});
