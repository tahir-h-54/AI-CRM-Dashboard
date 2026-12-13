import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
    {
        owner: {
            tyype: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
        content: { type: String, required: [true, "Note content is required"], trim: true },
        lead: { type: mongoose.Schema.Types.ObjectId, ref: "Lead", default: null },
        contact: { type: mongoose.Schema.Types.ObjectId, ref: "Contact", default: false },
        pinned: { type: Boolean, default: false },
    },
    { timestamps: true },
);

export const Note = mongoose.model("Note", noteSchema);