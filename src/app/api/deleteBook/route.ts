import { NextRequest } from "next/server";
import { sharedApi } from "@/lib/api/sharedApi";
import { API_ERROR_CODES } from "@/lib/api/apiContract";
import { getDBInstance } from "@/lib/data/getDBInstance";

export async function POST(req: NextRequest) {
  return sharedApi<{ deletedId: string }>(req, "ReadCatalog", async ({ body }) => {
    const bookId = typeof body.bookId === "string" ? body.bookId : "";
    if (!bookId) {
      return { errorCode: API_ERROR_CODES.BAD_REQUEST, message: "bookId is required" };
    }
    const deleted = await getDBInstance().deleteBook(bookId);
    if (deleted.error !== undefined) {
      console.error(`deleteBook failed: ${deleted.error}`);
      return { errorCode: API_ERROR_CODES.INTERNAL_ERROR, message: "Internal error" };
    }
    if (!deleted.result) {
      return { errorCode: API_ERROR_CODES.NOT_FOUND, message: `no book ${bookId}` };
    }
    return { result: { deletedId: bookId } };
  });
}
