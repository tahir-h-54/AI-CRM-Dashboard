import mongoose from "mongoose";

const contactionSchema = new mongoose.Schema(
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
        title: { type:String, trim: true, default: ""},
        tags: [{ type: String, trim: true}],
        notes: { type: String, default: ""},
        favorite: { type: Boolean, default: false},
    },
    {timestamps: true}
);

contractSchema.index({ name: "text", email: "text", company: "text" });

export const Contact = mongoose.model("Contact", contactionSchema);