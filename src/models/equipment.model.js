import mongoose from "mongoose";

const equipmentSchema = new mongoose.Schema({
    center: {       type: String, 
                    required: true, 
                    trim: true, 
                    maxlength: 160 },

    installation: { type: String,   
                    required: true, 
                    trim: true, 
                    maxlength: 180 },

    machine: {      type: String, 
                    required: true, 
                    trim: true, 
                    maxlength: 180 },

    component: {    type: String, 
                    trim: true, 
                    maxlength: 180, 
                    default: "" },

    is_active: {    type: Boolean,  
                    required: true, 
                    default: true },
}, {
    collection: "equipment",
    timestamps: { createdAt: "created_at", updatedAt: false },
});

equipmentSchema.index(
    { center: 1, installation: 1, machine: 1, component: 1 },
    { unique: true },
);

export const EquipmentModel = mongoose.model("Equipment", equipmentSchema);
