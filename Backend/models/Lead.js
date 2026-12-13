import mongoose from "mongoose";
export const LEAD_STATUS = ["new", "proposal", "qualified", "won", "lost"];
export const LEAD_PRIORITY = ["low", "medium", "high"];

const leadSchema = new mongoose.Schema(
    {
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
        name: {
            type: String,
            required: [true, "Lead name is required"],
            trim: true,
        },
        email: {
            type: String,
            required: [true, "Lead email is required"],
            unique: true,
            lowercase: true,
            default: "",
            trim: true,
            match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Please fill a valid email address"],
        },
        phone:{
            type: String,
            required: [true, "Lead phone number is required"],
            unique: true,
            default: "",
            
        },
        company:{
            type: String,
            trim: true,
            default: "",
        },
        status: {
            type: String,
            enum: LEAD_STATUS,
            default: "new",
            index: true,
        },
        priority: {
            type: String,
            enum: LEAD_PRIORITY,
            default: "medium",
        },
        source: {
            type: String,
            enum: ["website", "referral", "cold outreach", "social", "event", "other"],
            default: "",
        },
        value: { type: Number, default: 0, min: 0},
        notes: { type: String, default: "",},
        tags: [{ type:String, trim: true}],
        aiSummary: { type: String, default: ""},
        aiRiskSource: { type: Number, default: null},
        order: { type: Number, default: 0},
    },
    {timestamps: true}
);

export const Lead = mongoose.model("Lead", leadSchema);