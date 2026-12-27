import { model, type Model, models, Schema, type Types } from 'mongoose';
import { ProjectStatus } from "@/types";

export interface IProject {
    name: string;
    description?: string;
    status: ProjectStatus;
    owner: Types.ObjectId;
    members: Types.ObjectId[];
}
const ProjectSchema = new Schema<IProject>(
    {
        name: {type: String, required: true, trim: true},
        description: {type: String, default: ""},
        status: { type: String, enum: ["Pending","In Progress","Completed"], default:"Pending" },
        owner: {type: Schema.Types.ObjectId, ref: "User", required: true},
        members: [{type: Schema.Types.ObjectId, ref:"User"}]
    },
    {timestamps: true}
);
export default (models.Project as Model<IProject>) || model<IProject>("project", ProjectSchema)
