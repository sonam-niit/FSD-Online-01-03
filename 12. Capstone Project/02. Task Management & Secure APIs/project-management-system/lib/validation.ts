import { ApiError } from "./errors";

export const TASK_STATUSES = ["Todo", "In Progress", "Done"] as const;
export const TASK_PRIORITIES = ["Low", "Medium", "High"] as const;
export const PROJECT_STATUSES = ["Pending", "In Progress", "Completed"] as const;

type Body = Record<string, unknown>;
type Errors = Record<string, string>;

export const isObjectId = (value: unknown): value is string =>
  typeof value === "string" && /^[a-f\d]{24}$/i.test(value);

function str(body: Body, key: string, errors: Errors, max: number, required: boolean) {
  const value = body[key];
  if (value === undefined && !required) return undefined;
  if (typeof value !== "string" || (required && !value.trim())) {
    errors[key] = required ? `${key} is required` : `${key} must be text`;
  } else if (value.trim().length > max) {
    errors[key] = `${key} must be at most ${max} characters`;
  } else {
    return value.trim();
  }
  return undefined;
}

function oneOf<T extends string>(body: Body, key: string, list: readonly T[], errors: Errors) {
  const value = body[key];
  if (value === undefined) return undefined;
  if (list.includes(value as T)) return value as T;
  errors[key] = `${key} must be one of: ${list.join(", ")}`;
  return undefined;
}

// undefined = not sent, null = clear the field
function assigneeId(body: Body, errors: Errors) {
  const value = body.assignee;
  if (value === undefined) return undefined;
  if (value === null || value === "") return null;
  if (isObjectId(value)) return value;
  errors.assignee = "assignee must be a user ID";
  return undefined;
}

function date(body: Body, errors: Errors) {
  const value = body.dueDate;
  if (value === undefined) return undefined;
  if (value === null || value === "") return null;
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const d = new Date(`${value}T00:00:00Z`);
    // rejects dates such as 2027-02-31
    if (!Number.isNaN(d.getTime()) && d.toISOString().startsWith(value)) return d;
  }
  errors.dueDate = "dueDate must be a real date (YYYY-MM-DD)";
  return undefined;
}

// Drops fields that were not sent, then throws if anything was invalid
function done<T extends object>(data: T, errors: Errors) {
  if (Object.keys(errors).length) throw new ApiError("VALIDATION_ERROR", "Invalid input", errors);
  return Object.fromEntries(Object.entries(data).filter(([, v]) => v !== undefined)) as T;
}

export function parseTask(body: Body, mode: "create" | "update") {
  const errors: Errors = {};
  const create = mode === "create";
  if (create && !isObjectId(body.project)) errors.project = "project must be a project ID";

  const data = done(
    {
      title: str(body, "title", errors, 120, create),
      description: str(body, "description", errors, 2000, false),
      status: oneOf(body, "status", TASK_STATUSES, errors),
      priority: oneOf(body, "priority", TASK_PRIORITIES, errors),
      assignee: assigneeId(body, errors),
      dueDate: date(body, errors),
    },
    errors
  );
  if (!create && Object.keys(data).length === 0) {
    throw new ApiError("VALIDATION_ERROR", "Send at least one field to update");
  }
  return data;
}

export function parseProject(body: Body, mode: "create" | "update") {
  const errors: Errors = {};
  const name = str(body, "name", errors, 120, mode === "create");
  if (name === "") errors.name = "name cannot be empty";
  const emails = str(body, "memberEmails", errors, 2000, false);

  return done(
    {
      name,
      description: str(body, "description", errors, 2000, false),
      status: oneOf(body, "status", PROJECT_STATUSES, errors),
      memberEmails: emails?.toLowerCase().split(",").map((e) => e.trim()).filter(Boolean),
    },
    errors
  );
}

export function parseCredentials(body: Body, mode: "login" | "register") {
  const errors: Errors = {};
  const email = str(body, "email", errors, 200, true)?.toLowerCase();
  if (email && !/^\S+@\S+\.\S+$/.test(email)) errors.email = "Enter a valid email";

  const password = typeof body.password === "string" ? body.password : "";
  if (!password) errors.password = "password is required";
  // bcrypt reads only the first 72 bytes
  else if (mode === "register" && (password.length < 8 || new TextEncoder().encode(password).length > 72)) {
    errors.password = "password must be 8 to 72 characters";
  }
  const name = mode === "register" ? str(body, "name", errors, 80, true) : undefined;

  done({}, errors);
  return { name: name!, email: email!, password };
}
