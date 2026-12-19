// Every API route goes through sharedApi. It:
//   1. parses the JSON body,
//   2. verifies the caller's identity from body.userData { uid, token },
//   3. checks the caller may perform the route's action (RBAC),
//   4. runs the route's own logic, turning any thrown error into a 500.
//
// Routes therefore only contain their own logic, and an unauthenticated or
// unauthorised request never reaches the data layer.

import { NextRequest, NextResponse } from "next/server";
import { verifyUserToken, type AuthenticatedUser } from "@/lib/auth/fakeAuth";
import { isPermitted, type ActionType } from "@/lib/auth/rbacPolicy";
import {
  API_ERROR_CODES,
  HTTP_STATUS_FOR_CODE,
  apiFailure,
  apiSuccess,
  type ApiErrorCode,
} from "./apiContract";

export interface ApiContext {
  user: AuthenticatedUser;
  body: Record<string, unknown>;
}

export type RouteOutcome<T> =
  | { result: T }
  | { errorCode: ApiErrorCode; message: string };

export function respond<T>(outcome: RouteOutcome<T>): NextResponse {
  if ("errorCode" in outcome) {
    return NextResponse.json(apiFailure(outcome.errorCode, outcome.message), {
      status: HTTP_STATUS_FOR_CODE[outcome.errorCode],
    });
  }
  return NextResponse.json(apiSuccess(outcome.result), { status: 200 });
}

export async function sharedApi<T>(
  req: NextRequest,
  action: ActionType,
  nextStep: (ctx: ApiContext) => Promise<RouteOutcome<T>>,
): Promise<NextResponse> {
  let body: Record<string, unknown>;
  try {
    const parsed = await req.json();
    body = parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return respond({ errorCode: API_ERROR_CODES.BAD_REQUEST, message: "body must be JSON" });
  }

  const userData = (body.userData ?? {}) as { uid?: unknown; token?: unknown };
  const verified = verifyUserToken(userData.uid, userData.token);
  if (!verified.ok) {
    return respond({ errorCode: API_ERROR_CODES.UNAUTHENTICATED, message: "not signed in" });
  }

  if (!isPermitted(verified.user.roles, action)) {
    return respond({ errorCode: API_ERROR_CODES.FORBIDDEN, message: `not permitted: ${action}` });
  }

  try {
    return respond(await nextStep({ user: verified.user, body }));
  } catch (err) {
    console.error(`API error during ${action}:`, err);
    return respond({ errorCode: API_ERROR_CODES.INTERNAL_ERROR, message: "Internal error" });
  }
}
