import { Schema, model, models, type Model, type Types } from "mongoose";
import { TASK_PRIORITIES, TASK_STATUSES } from "@/lib/validation";
import type { TaskPriority, TaskStatus } from "@/types";

export interface ITask {
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  project: Types.ObjectId;        // link to Project
  assignee?: Types.ObjectId | null; // link to User who does it
  createdBy: Types.ObjectId;      // link to User who made it
  dueDate?: Date | null;
}

const TaskSchema = new Schema<ITask>(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, default: "", maxlength: 2000 },
    status: { type: String, enum: TASK_STATUSES, default: "Todo" },
    priority: { type: String, enum: TASK_PRIORITIES, default: "Medium" },
    project: { type: Schema.Types.ObjectId, ref: "Project", required: true },
    assignee: { type: Schema.Types.ObjectId, ref: "User", default: null },
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    dueDate: { type: Date, default: null },
  },
  { timestamps: true }
);

// Indexes for the common filters
TaskSchema.index({ project: 1, status: 1, priority: 1 });
TaskSchema.index({ assignee: 1, status: 1 });

export default (models.Task as Model<ITask>) || model<ITask>("Task", TaskSchema);
