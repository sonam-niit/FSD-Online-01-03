import { model, Model, models, Schema } from 'mongoose';
import { Role } from "@/types";

export interface IUser {
    name: string;
    email: string;
    password: string; // bcrypt hash, no plain password
    role: Role
}
const UserSchema = new Schema<IUser>(
    {
        name: {type: String, required: true, trim: true},
        email: {type: String, required: true, unique: true, lowercase:true, trim: true},
        password: { type: String, required: true, select: false},
        role: { type: String, enum: ["admin","manager","member"], default:"member" }
    },
    {timestamps: true}
);
export default (models.User as Model<IUser>) || model<IUser>("User", UserSchema)

// models.User: Check if User model already exist
// as Model<IUser> Tell Typescript that the existing model follow ,this IUser Type
// model<IUser>("User", UserSchema) : if model not exist then create new using UserSchema