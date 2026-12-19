import { NextRequest } from "next/server";
import { sharedApi } from "@/lib/api/sharedApi";
import { API_ERROR_CODES } from "@/lib/api/apiContract";
import { isPermitted } from "@/lib/auth/rbacPolicy";
import { getDBInstance } from "@/lib/data/getDBInstance";
import type { BooksPageData } from "@/lib/interfaces/dataTypes";

export async function POST(req: NextRequest) {
  return sharedApi<BooksPageData>(req, "ReadCatalog", async ({ user }) => {
    const books = await getDBInstance().getBooks();
    if (books.error !== undefined) {
      console.error(`getBooks failed: ${books.error}`);
      return { errorCode: API_ERROR_CODES.INTERNAL_ERROR, message: "Internal error" };
    }
    return {
      result: {
        books: books.result,
        canEdit: isPermitted(user.roles, "MutateCatalog"),
      },
    };
  });
}
