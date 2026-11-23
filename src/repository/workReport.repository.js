

import { WorkReports, Equipment } from "../models/index.js";


//! ++++++++++++ CRUD workReports +++++++++++++++++++++++++++++++++

//! =========== ENDPOINT ====================================

//! ------------ C ( CREATE ) --------------------------------

//? CREAR DATO

const create    = async (data) => {
    const workReports  = await WorkReports.create(data)
    return workReports;
}

//! ----------- R ( READ ) ----------------------------------

//? LISTA DE DATOS

const getAll    = async () => {
    const workReportss = await WorkReports.findAll({
        include: {
            model: Equipment,
            as: "equipment",                
            attributes: ["id", "center", "installation", "machine", "component"] 
        }
    });
    return workReportss
};

//? DATO INDIVIDUAL

const getById   = async (id) => {
    const workReports  = await WorkReports.findByPk(id, {
        include: {
            model: Equipment,
            as: "equipment",               
            attributes: ["id", "center", "installation", "machine", "component"] 
        }
    })
    return workReports;
};

//! ------------- U ( UPDATE ) -------------------------------

//? CAMBIA TODO EL DATO

const update    = async (id, data) => {
    const {original_ot, work_date, shift, responsible_group, had_downtime, cause, work_performed, equipment_id, created_by_user_id, created_at} = data;
    const workReports  = await WorkReports.findByPk(id)
    if ( workReports) {
    workReports.original_ot   = original_ot ?? workReports.original_ot; 
    workReports.work_date  = work_date ?? workReports.work_date;
    workReports.shift = shift ?? workReports.shift;
    workReports.responsible_group   = responsible_group ?? workReports.responsible_group;
    workReports.had_downtime = had_downtime === undefined ? workReports.had_downtime : had_downtime === "true" || had_downtime === true; 
    workReports.cause = cause ?? workReports.cause;
    workReports.work_performed = work_performed ?? workReports.work_performed;
    workReports.equipment_id = equipment_id ?? workReports.equipment_id;
    workReports.created_by_user_id = created_by_user_id ?? workReports.created_by_user_id;
    workReports.created_at = created_at ?? workReports.created_at;
        await workReports.save();
        return workReports ;
    } else {
        return null;
    }
};

const modify    = async (id, data) => {
    const {original_ot, work_date, shift, responsible_group, had_downtime, cause, work_performed, equipment_id, created_by_user_id, created_at} = data;
    const workReports  = await WorkReports.findByPk(id)
    if (!workReports) {
        return null
    }
    workReports.original_ot   = original_ot ?? workReports.original_ot; 
    workReports.work_date  = work_date ?? workReports.work_date;
    workReports.shift = shift ?? workReports.shift;
    workReports.responsible_group   = responsible_group ?? workReports.responsible_group;
    workReports.had_downtime = had_downtime === undefined ? workReports.had_downtime : had_downtime === "true" || had_downtime === true; 
    workReports.cause = cause ?? workReports.cause;
    workReports.work_performed = work_performed ?? workReports.work_performed;
    workReports.equipment_id = equipment_id ?? workReports.equipment_id;
    workReports.created_by_user_id = created_by_user_id ?? workReports.created_by_user_id;
    workReports.created_at = created_at ?? workReports.created_at;
    await workReports.save();
    return workReports;
}

//! ------------ D ( DELETE ) ---------------------------------

//? BORRADO DEL DATO

const remove = async (id) => {
    const workReports = await WorkReports.findByPk(id);  
    if (workReports) {
        await workReports.destroy();
        return workReports;
    }
    return null;
};


export default {
    create,
    getAll,
    getById,
    update,
    modify,
    remove
};
