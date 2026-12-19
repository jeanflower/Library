import { describe, expect, it } from "vitest";
import { API_ERROR_CODES, HTTP_STATUS_FOR_CODE, apiFailure, apiSuccess } from "./apiContract";

describe("apiContract", () => {
  it("wraps a result in a success envelope", () => {
    expect(apiSuccess({ id: "b1" })).toEqual({ ok: true, result: { id: "b1" } });
  });

  it("wraps a code and message in a failure envelope", () => {
    expect(apiFailure(API_ERROR_CODES.FORBIDDEN, "nope")).toEqual({
      ok: false,
      error: { code: "FORBIDDEN", message: "nope" },
    });
  });

  it("maps every error code to an HTTP status", () => {
    for (const code of Object.values(API_ERROR_CODES)) {
      expect(HTTP_STATUS_FOR_CODE[code]).toBeGreaterThanOrEqual(400);
    }
  });
});
