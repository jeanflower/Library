import { beforeEach, describe, expect, it } from "vitest";
import { POST } from "./route";
import { MemoryDB, resetMemoryDB } from "@/lib/data/memoryDB";
import { postRequest, userDataFor } from "@/test/apiTestHelpers";

beforeEach(() => resetMemoryDB());

const kindred = { title: "Kindred", author: "Octavia E. Butler", isbn: "978-0807083697", totalCopies: 2 };

describe("POST /api/addBook", () => {
  it("lets a librarian add a book", async () => {
    const res = await POST(postRequest("addBook", { userData: userDataFor("librarian"), book: kindred }));
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.result).toMatchObject({ title: "Kindred", isbn: "9780807083697" });
    expect((await new MemoryDB().getBooks()).result).toHaveLength(5);
  });

  it("forbids a member from adding a book", async () => {
    const res = await POST(postRequest("addBook", { userData: userDataFor("member"), book: kindred }));
    expect(res.status).toBe(403);
    expect((await new MemoryDB().getBooks()).result).toHaveLength(4);
  });

  it("rejects an invalid ISBN", async () => {
    const res = await POST(postRequest("addBook", { userData: userDataFor("librarian"), book: { ...kindred, isbn: "123" } }));
    expect(res.status).toBe(400);
    expect((await res.json()).error.message).toMatch(/isbn/);
  });

  it("rejects a duplicate ISBN", async () => {
    await POST(postRequest("addBook", { userData: userDataFor("librarian"), book: kindred }));
    const res = await POST(postRequest("addBook", { userData: userDataFor("librarian"), book: kindred }));
    expect(res.status).toBe(400);
  });
});
