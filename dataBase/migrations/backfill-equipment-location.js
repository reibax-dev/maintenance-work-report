/**
 * @fileoverview Completa la ubicación histórica de partes antiguos y permite simular la migración sin escribir.
 */

import mongoose from "mongoose";
import connectDB from "../../src/config/db.js";
import { Equipment, WorkReports } from "../../src/models/index.js";

const dryRun = process.argv.includes("--dry-run");
let found = 0;
let updated = 0;
let missingEquipment = 0;

await connectDB();
try {
    for await (const report of WorkReports.find({ equipment_location: null }).select("_id equipment_id").cursor()) {
        found += 1;
        const equipment = await Equipment.findById(report.equipment_id);
        if (!equipment) {
            missingEquipment += 1;
            continue;
        }
        if (dryRun) continue;
        const location = {
            center: equipment.center,
            installation: equipment.installation,
            machine: equipment.machine,
            component: equipment.component ?? "",
        };
        const result = await WorkReports.updateOne(
            { _id: report._id, equipment_location: null },
            { $set: { equipment_location: location } },
        );
        updated += result.modifiedCount;
    }
    console.log(JSON.stringify({ dryRun, found, updated, missingEquipment }));
} finally {
    await mongoose.disconnect();
}
