// Role-based access control. Routes ask "may this user perform this action?"
// and never check role names directly, so the policy lives in one place.

export type Role = "admin" | "librarian" | "member";

export type ActionType =
  | "ReadCatalog"
  | "MutateCatalog"
  | "ReadMembers";

const ROLE_PERMISSIONS: Record<Role, readonly ActionType[]> = {
  admin: ["ReadCatalog", "MutateCatalog", "ReadMembers"],
  librarian: ["ReadCatalog", "MutateCatalog", "ReadMembers"],
  member: ["ReadCatalog"],
};

export function isPermitted(roles: readonly Role[], action: ActionType): boolean {
  return roles.some((role) => ROLE_PERMISSIONS[role]?.includes(action));
}
