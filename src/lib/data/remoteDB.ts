// Placeholder for the cloud database implementation (for example Firestore
// on GCP). Not built yet: every method reports that it is not implemented.

import type { DBInterface, DBResult } from "./dbInterface";

const notImplemented = async <T>(): Promise<DBResult<T>> => ({
  error: "RemoteDB is not implemented yet; run with LOCAL_TEST_DATA=true",
});

export class RemoteDB implements DBInterface {
  getBooks = notImplemented;
  getBook = notImplemented;
  addBook = notImplemented;
  deleteBook = notImplemented;
  getMembers = notImplemented;
}
