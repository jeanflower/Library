import { NextRequest } from "next/server";
import { sharedApi } from "@/lib/api/sharedApi";
import { API_ERROR_CODES } from "@/lib/api/apiContract";
import { getDBInstance } from "@/lib/data/getDBInstance";
import type { Book, NewBookInput } from "@/lib/interfaces/dataTypes";

function parseNewBook(raw: unknown): NewBookInput | string {
  if (!raw || typeof raw !== "object") return "book is required";
  const b = raw as Record<string, unknown>;
  const title = typeof b.title === "string" ? b.title.trim() : "";
  const author = typeof b.author === "string" ? b.author.trim() : "";
  const isbn = typeof b.isbn === "string" ? b.isbn.replace(/-/g, "").trim() : "";
  const totalCopies = b.totalCopies;
  if (!title) return "title is required";
  if (!author) return "author is required";
  if (!/^\d{13}$/.test(isbn)) return "isbn must be 13 digits";
  if (typeof totalCopies !== "number" || !Number.isInteger(totalCopies) || totalCopies < 1) {
    return "totalCopies must be a positive whole number";
  }
  return { title, author, isbn, totalCopies };
}

export async function POST(req: NextRequest) {
  return sharedApi<Book>(req, "MutateCatalog", async ({ body }) => {
    const input = parseNewBook(body.book);
    if (typeof input === "string") {
      return { errorCode: API_ERROR_CODES.BAD_REQUEST, message: input };
    }
    const added = await getDBInstance().addBook(input);
    if (added.error !== undefined) {
      return { errorCode: API_ERROR_CODES.BAD_REQUEST, message: added.error };
    }
    return { result: added.result };
  });
}
