import User from "./user.model.js";
import Equipment from "./equipment.js";   
import WorkReports from "./workReport.js"; 


WorkReports.belongsTo(User, { foreignKey: "created_by_user_id", as: "creator" }); 
WorkReports.belongsTo(Equipment, { foreignKey: "equipment_id", as: "equipment" }); 
Equipment.hasMany(WorkReports, { foreignKey: "equipment_id", as: "workReports" }); 
User.hasMany(WorkReports, { foreignKey: "created_by_user_id", as: "workReports" }); 
User.belongsToMany(Equipment, { through: WorkReports, foreignKey: "created_by_user_id", otherKey: "equipment_id", as: "equipments" }); 
Equipment.belongsToMany(User, { through: WorkReports, foreignKey: "equipment_id", otherKey: "created_by_user_id", as: "users" });


export {
    User,
    Equipment,
    WorkReports
}
