// The one way the UI calls the API: POST JSON with the caller's userData,
// then unwrap the standard envelope.

import type { ApiErrorCode, ApiResponse } from "@/lib/api/apiContract";
import { getSession } from "./session";

export type ClientResult<T> =
  | { result: T; error?: undefined }
  | { result?: undefined; error: { code: ApiErrorCode | "NETWORK"; message: string } };

export async function postApi<T>(route: string, body: Record<string, unknown> = {}): Promise<ClientResult<T>> {
  const session = getSession();
  const userData = session ? { uid: session.uid, token: session.token } : undefined;
  try {
    const res = await fetch(`/api/${route}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...body, userData }),
    });
    const json = (await res.json()) as ApiResponse<T>;
    return json.ok ? { result: json.result } : { error: json.error };
  } catch (err) {
    return { error: { code: "NETWORK", message: String(err) } };
  }
}
