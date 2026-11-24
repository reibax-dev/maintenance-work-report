import mongoose from "mongoose";

const workReportSchema = new mongoose.Schema({
    original_ot: {  type: String, 
                    trim: true, 
                    match: /^-?\d+$/ },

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
}, {
    collection: "work_reports",
    timestamps: { createdAt: "created_at", updatedAt: false },
});

workReportSchema.index(
    { original_ot: 1 },
    { unique: true, partialFilterExpression: { original_ot: { $type: "string" } } },
);

export default mongoose.model("WorkReport", workReportSchema);
