import type { WorkspaceRole } from "@/types";

const rank: Record<WorkspaceRole, number> = {
  VIEWER: 0,
  MEMBER: 1,
  ADMIN: 2,
  OWNER: 3,
};

export function hasRole(role: WorkspaceRole, minimum: WorkspaceRole) {
  return rank[role] >= rank[minimum];
}

export function canManageWorkspace(role: WorkspaceRole) {
  return role === "OWNER" || role === "ADMIN";
}

export function canDeleteWorkspace(role: WorkspaceRole) {
  return role === "OWNER";
}

export function canManageBilling(role: WorkspaceRole) {
  return role === "OWNER";
}

export function canMutateCoreEntity(role: WorkspaceRole) {
  return role === "OWNER" || role === "ADMIN" || role === "MEMBER";
}

export function assertWorkspaceAccess(isMember: boolean) {
  if (!isMember) {
    throw new Error("Você não tem acesso a este workspace.");
  }
}
