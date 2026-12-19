// Resets the in-memory database to its seed data so each Cypress test
// starts from a known state. Only available with LOCAL_TEST_DATA=true.

import { NextResponse } from "next/server";
import { apiFailure, apiSuccess, API_ERROR_CODES } from "@/lib/api/apiContract";
import { resetMemoryDB } from "@/lib/data/memoryDB";

export async function POST() {
  if (process.env.LOCAL_TEST_DATA !== "true") {
    return NextResponse.json(apiFailure(API_ERROR_CODES.NOT_FOUND, "not found"), { status: 404 });
  }
  resetMemoryDB();
  return NextResponse.json(apiSuccess({ reset: true }));
}
