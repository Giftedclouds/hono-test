import { Schema, model } from "mongoose";

export interface User {
  username: string;
  password: string;
  userId: string;
}
const userSchema = new Schema<User>({
   userId: {type: String, unique: true, },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

const UserModel = model<User>('User', userSchema);

export interface Task {
  title: string;
  completed: boolean;
  userId: string;
  taskId: string;
}

const taskSchema = new Schema<Task>({
   taskId: {type: String, unique: true, },  // enforce uniqueness in DB
  title: { type: String, required: true },
  completed: { type: Boolean, default: false },
  userId: { type: String, required: true },
});

const TaskModel = model<Task>('Task', taskSchema);

export  { UserModel, TaskModel };