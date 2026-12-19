import type { DBInterface } from "./dbInterface";
import { MemoryDB } from "./memoryDB";
import { RemoteDB } from "./remoteDB";

export function getDBInstance(): DBInterface {
  return process.env.LOCAL_TEST_DATA === "true" ? new MemoryDB() : new RemoteDB();
}
