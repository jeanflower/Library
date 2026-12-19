import { NextRequest } from "next/server";
import { sharedApi } from "@/lib/api/sharedApi";
import { API_ERROR_CODES } from "@/lib/api/apiContract";
import { getDBInstance } from "@/lib/data/getDBInstance";
import type { Member } from "@/lib/interfaces/dataTypes";

export async function POST(req: NextRequest) {
  return sharedApi<{ members: Member[] }>(req, "ReadMembers", async () => {
    const members = await getDBInstance().getMembers();
    if (members.error !== undefined) {
      console.error(`getMembers failed: ${members.error}`);
      return { errorCode: API_ERROR_CODES.INTERNAL_ERROR, message: "Internal error" };
    }
    return { result: { members: members.result } };
  });
}
