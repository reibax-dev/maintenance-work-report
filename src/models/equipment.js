import { DataTypes } from "sequelize";
import sequelize from "../config/data.base.js";      

const Equipment = sequelize.define("Equipment", {
    id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
    },
    center: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    installation: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    machine: {
        type: DataTypes.STRING,
        allowNull: false
    },
    component: {
        type: DataTypes.STRING,
        defaultValue: "",       
        allowNull: false
    },
    is_active: {            
        type: DataTypes.BOOLEAN,
        defaultValue: true,
        allowNull: false
    }
}, {
    schema: "public",       
    tableName: "equipment", 
    timestamps: true,
    underscored: true,
    createdAt: "created_at",
    updatedAt: false        
})

export default Equipment
