import mongoose from "mongoose";

export const TASK_STATUS = ["pending", "in progress", "completed"];
export const TASK_PRIORITY = ["low", "medium", "high"];

const taskSchema = new mongoose.Schema(
    {
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
        title: {
            type: String,
            required: [true, "Task title is required"],
            trim: true
        },
        description: {
            type: String,
            trim: true,
            default: ""
        },
        status: {
            type: String,
            enum: TASK_STATUS,
            default: "pending"
        },
        priority: {
            type: String,
            enum: TASK_PRIORITY,
            default: "medium"
        },
        dueDate: {
            type: Date,
            default: null
        },
        relatedLead: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Lead",
            default: null
        },
        relatedContact: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Contact",
            default: null
        },
        completedAt: { type: Date, default: null },
    },
    { timestamps: true }
);

export const Task = mongoose.model("Task", taskSchema);