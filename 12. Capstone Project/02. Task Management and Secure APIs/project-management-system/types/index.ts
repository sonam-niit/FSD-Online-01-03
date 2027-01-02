export type Role = "admin" | "manager" | "member";
export type ProjectStatus = "Pending" | "In Progress" | "Completed";
export type TaskStatus = "Todo" | "In Progress" | "Done";
export type TaskPriority = "Low" | "Medium" | "High";

export interface SafeUser {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface Person {
  _id: string;
  name: string;
  email: string;
}

export interface ProjectDTO {
  _id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  owner: Person;
  members: Person[];
}

export interface TaskDTO {
  _id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignee?: Person | null;
  dueDate?: string | null;
}
