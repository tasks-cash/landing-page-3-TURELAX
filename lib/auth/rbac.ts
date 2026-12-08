export type Role = "client" | "admin" | "team" | "super_admin";

const permissions: Record<Role, string[]> = {
  client: [
    "projects:read", "invoices:read", "payments:read",
    "files:read", "messages:read", "support:create",
  ],
  team: [
    "projects:read", "projects:write", "clients:read",
    "invoices:read", "support:read",
  ],
  admin: ["*"],
  /** Super Admin — full access to every module, same wildcard as admin. */
  super_admin: ["*"],
};

export function hasPermission(role: Role, permission: string): boolean {
  const perms = permissions[role];
  return perms.includes("*") || perms.includes(permission);
}

export function requireRole(userRole: Role, allowedRoles: Role[]): boolean {
  return allowedRoles.includes(userRole);
}
