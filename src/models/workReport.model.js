import mongoose from "mongoose";

const workReportSchema = new mongoose.Schema({

    work_date: {    type: Date, 
                    required: true },

    shift: {        type: String, 
                    required: true, 
                    enum: ["manana", "tarde", "noche"] },

    responsible_group: { type: String, 
                    required: true, 
                    enum: ["1", "2", "3", "4", "5", "D", "JA"] },

    had_downtime: { type: Boolean, 
                    required: true },

    cause: {        type: String, 
                    required: true, 
                    enum: ["AVERIA_ELECTRICA", "TRABAJO_ELECTRICO"] },

    work_performed: { type: String, 
                    required: true, 
                    trim: true, 
                    maxlength: 5000 },

    equipment_id: { type: mongoose.Schema.Types.ObjectId, 
                    ref: "Equipment", required: true },

    created_by_user_id: { type: mongoose.Schema.Types.ObjectId, 
                    ref: "User", required: true },

    author_username: { type: String,
                    trim: true,
                    maxlength: 120 },
}, {
    collection: "work_reports",
    timestamps: { createdAt: "created_at", updatedAt: false },
});

export const WorkReportModel = mongoose.model("WorkReport", workReportSchema);
