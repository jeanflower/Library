import { beforeEach, describe, expect, it } from "vitest";
import { POST } from "./route";
import { MemoryDB, resetMemoryDB } from "@/lib/data/memoryDB";
import { postRequest, userDataFor } from "@/test/apiTestHelpers";

beforeEach(() => resetMemoryDB());

describe("POST /api/deleteBook", () => {
  it("lets a librarian delete a book", async () => {
    const res = await POST(postRequest("deleteBook", { userData: userDataFor("librarian"), bookId: "b-002" }));
    expect(res.status).toBe(200);
    expect((await res.json()).result).toEqual({ deletedId: "b-002" });
    expect((await new MemoryDB().getBook("b-002")).result).toBeNull();
  });

  it("reports a missing book as not found", async () => {
    const res = await POST(postRequest("deleteBook", { userData: userDataFor("librarian"), bookId: "b-999" }));
    expect(res.status).toBe(404);
  });

  it("requires a bookId", async () => {
    const res = await POST(postRequest("deleteBook", { userData: userDataFor("librarian") }));
    expect(res.status).toBe(400);
  });
});
