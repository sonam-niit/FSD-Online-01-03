import { Schema, model, models, type Model, type Types } from "mongoose";
import type { TaskStatus } from "@/types";

export interface ITask {
  title: string;
  description?: string;
  project: Types.ObjectId;
  assignee?: Types.ObjectId | null;
  status: TaskStatus;
  dueDate?: Date | null;
}

const TaskSchema = new Schema<ITask>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    project: { type: Schema.Types.ObjectId, ref: "Project", required: true },
    assignee: { type: Schema.Types.ObjectId, ref: "User", default: null },
    status: { type: String, enum: ["Todo", "In Progress", "Done"], default: "Todo" },
    dueDate: { type: Date, default: null },
  },
  { timestamps: true }
);

export default (models.Task as Model<ITask>) || model<ITask>("Task", TaskSchema);
