export type Role = "admin" | "manager" | "member";
export type ProjectStatus = "Pending" | "In Progress" | "Completed";
export type TaskStatus = "Todo"|"In Progress"|"Done";

export interface SafeUser {
    id: string;
    name: string;
    email: string;
    role: Role;
}