import { DataTypes } from "sequelize";
import sequelize from "../config/data.base.js";      //* Corregido: ESM necesita la extensión .js

const WorkReports = sequelize.define("WorkReports", {
    id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
    },
    original_ot: {
        type: DataTypes.BIGINT,
        unique: true
    },
    work_date: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    shift: {
        type: DataTypes.STRING,
        allowNull: false
    },
    responsible_group: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    had_downtime: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
    },
    cause: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    work_performed: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    equipment_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
    },
    created_by_user_id: {   //* Corregido: faltaba y la FK created_by_user_id no se podía guardar
        type: DataTypes.BIGINT,
        allowNull: true,
    }
}, {
    schema: "public",       //* Corregido: "public.work_reports" se citaba como un único identificador
    tableName: "work_reports", //* Corregido: el esquema se indica con schema
    timestamps: true,
    underscored: true,
    createdAt: "created_at",//* Corregido: Sequelize generaba createdAt
    updatedAt: false        //* Corregido: la tabla no tiene columna updated_at
})

export default WorkReports
