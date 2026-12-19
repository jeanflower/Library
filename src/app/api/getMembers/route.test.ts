import { describe, expect, it } from "vitest";
import { POST } from "./route";
import { postRequest, userDataFor } from "@/test/apiTestHelpers";

describe("POST /api/getMembers", () => {
  it("returns members to a librarian", async () => {
    const res = await POST(postRequest("getMembers", { userData: userDataFor("librarian") }));
    expect(res.status).toBe(200);
    expect((await res.json()).result.members).toHaveLength(3);
  });

  it("hides members from a member", async () => {
    const res = await POST(postRequest("getMembers", { userData: userDataFor("member") }));
    expect(res.status).toBe(403);
  });
});
