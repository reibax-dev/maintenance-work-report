import { HttpError } from "../utils/HttpError.js";


import { Equipment } from "../models/index.js";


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

//? El borrado se habilitará al conservar los datos históricos del parte.

const remove = async () => {
    throw new HttpError(409, "Deletion is unavailable until historical report data is preserved");
};

export default {
    create,
    getAll,
    getById,
    update,
    modify,
    remove
};
