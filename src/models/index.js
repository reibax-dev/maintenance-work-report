/**
 * @fileoverview Reúne y exporta los modelos Mongoose usados por el resto de la API.
 */

export { default as User } from "./user.model.js";
export { EquipmentModel, EquipmentModel as Equipment } from "./equipment.model.js";
export { WorkReportModel, WorkReportModel as WorkReports } from "./workReport.model.js";
