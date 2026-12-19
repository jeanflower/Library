import { describe, expect, it } from "vitest";
import { verifyUserToken } from "./fakeAuth";
import { isPermitted } from "./rbacPolicy";

describe("verifyUserToken", () => {
  it("accepts a matching uid and token", () => {
    const result = verifyUserToken("u-librarian", "fake-token-librarian");
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.user.roles).toEqual(["librarian"]);
      expect(result.user).not.toHaveProperty("token");
    }
  });

  it("rejects another user's token", () => {
    expect(verifyUserToken("u-admin", "fake-token-member").ok).toBe(false);
  });

  it("rejects missing credentials", () => {
    expect(verifyUserToken(undefined, undefined).ok).toBe(false);
    expect(verifyUserToken("u-admin", "").ok).toBe(false);
  });
});

describe("isPermitted", () => {
  it("lets members read the catalog but not change it", () => {
    expect(isPermitted(["member"], "ReadCatalog")).toBe(true);
    expect(isPermitted(["member"], "MutateCatalog")).toBe(false);
  });

  it("lets librarians change the catalog", () => {
    expect(isPermitted(["librarian"], "MutateCatalog")).toBe(true);
  });

  it("denies everything when a user has no roles", () => {
    expect(isPermitted([], "ReadCatalog")).toBe(false);
  });
});
