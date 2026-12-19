import { beforeEach, describe, expect, it } from "vitest";
import { POST } from "./route";
import { resetMemoryDB } from "@/lib/data/memoryDB";
import { postRequest, userDataFor } from "@/test/apiTestHelpers";

beforeEach(() => resetMemoryDB());

describe("POST /api/getBooks", () => {
  it("rejects a caller with no credentials", async () => {
    const res = await POST(postRequest("getBooks", {}));
    expect(res.status).toBe(401);
    expect(await res.json()).toMatchObject({ ok: false, error: { code: "UNAUTHENTICATED" } });
  });

  it("rejects a forged token", async () => {
    const res = await POST(postRequest("getBooks", { userData: { uid: "u-admin", token: "guess" } }));
    expect(res.status).toBe(401);
  });

  it("returns books to a member, without edit rights", async () => {
    const res = await POST(postRequest("getBooks", { userData: userDataFor("member") }));
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.result.books).toHaveLength(4);
    expect(json.result.canEdit).toBe(false);
  });

  it("tells a librarian they can edit", async () => {
    const res = await POST(postRequest("getBooks", { userData: userDataFor("librarian") }));
    expect((await res.json()).result.canEdit).toBe(true);
  });
});
