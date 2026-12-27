import { Role } from "@/types";

export type Action = "create"|"update"|"delete"|"view";

export const ROLES: Role[]=["admin","manager","member"];

export const permission: Record<Role,Action[]>={
    admin: ["create","update","delete","view"],
    manager: ["create","update","view"],
    member:["update","view"]
}

export function hasPermission(role:Role,action:Action){
    return permission[role].includes(action);
}