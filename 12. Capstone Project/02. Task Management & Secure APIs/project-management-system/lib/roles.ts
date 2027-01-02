import { Role } from "@/types";

export type Action = "create"|"update"|"delete"|"view";

export const ROLES: Role[]=["admin","manager","member"];

export const permissions: Record<Role,Action[]>={
    admin: ["create","update","delete","view"],
    manager: ["create","update","view"],
    member:["update","view"]
}

export function hasPermission(role:Role,action:Action){
    return permissions[role].includes(action);
}

export const rolesThatCan = (action: Action) => ROLES.filter((r) => permissions[r].includes(action));

export const homeFor: Record<Role, string> = {
  admin: "/admin",
  manager: "/projects",
  member: "/dashboard",
};
