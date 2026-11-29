/**
 * @fileoverview Consulta y modifica equipos, conservando la ubicación histórica antes de borrarlos.
 */

import { HttpError } from "../utils/HttpError.js";


import { Equipment, WorkReports } from "../models/index.js";


//! ++++++++++++ CRUD equipment +++++++++++++++++++++++++++++++++

//! =========== ENDPOINT ====================================

//! ------------ C ( CREATE ) --------------------------------

//? CREAR DATO

const create = async (data) => {
    return Equipment.create(data);
};

//! ----------- R ( READ ) ----------------------------------

//? LISTA DE DATOS

const getAll            = async () => {
    const equipments    = await Equipment.find();
    return equipments
};

//? BUSCAR POR UBICACIÓN ( para los campos escritos en el parte )

const findByLocation    = async ({center, installation, machine, component}) => {
    const equipment     = await Equipment.findOne({center, installation, machine, component }
    );
    return equipment;
};

//? DATO INDIVIDUAL

const getById = async (id) => {
    return Equipment.findById(id);
};

//! ------------- U ( UPDATE ) -------------------------------

//? CAMBIA TODO EL DATO

const update            = async (id, data) => {
    const {center, installation, machine, component, created_at} = data;
    const equipment     = await Equipment.findById(id)
    if ( equipment) {
        equipment.center        = center ?? equipment.center;           
        equipment.installation  = installation ?? equipment.installation;
        equipment.machine       = machine ?? equipment.machine;
        equipment.component     = component ?? equipment.component;
        equipment.created_at    = created_at ?? equipment.created_at;
        await equipment.save();
        return equipment ;
    } else {
        return null;
    }
};

const modify        = async (id, data) => {
    const {center, installation, machine, component, created_at} = data;
    const equipment = await Equipment.findById(id)
    if (!equipment) {
        return null
    }
    equipment.center        = center ?? equipment.center;
    equipment.installation  = installation ?? equipment.installation;
    equipment.machine       = machine ?? equipment.machine;
    equipment.component     = component ?? equipment.component;
    equipment.created_at    = created_at ?? equipment.created_at;
    await equipment.save();
    return equipment;
}

//! ------------ D ( DELETE ) ---------------------------------

//? Completa la ubicación en partes antiguos antes de borrar el equipo.
const remove = async (id) => {
    const equipment = await Equipment.findById(id);
    if (!equipment) return null;
    const missingLocation = {
        equipment_id: equipment._id,
        $or: [
            { equipment_location: { $exists: false } },
            { equipment_location: null },
        ],
    };
    const location = {
        center: equipment.center,
        installation: equipment.installation,
        machine: equipment.machine,
        component: equipment.component ?? "",
    };
    await WorkReports.updateMany(missingLocation, { $set: { equipment_location: location } });
    if (await WorkReports.exists(missingLocation)) {
        throw new HttpError(409, "Cannot delete equipment while reports lack its historical location");
    }
    await equipment.deleteOne();
    return equipment;
};

export default {
    create,
    getAll,
    getById,
    update,
    modify,
    remove
};
