

import { Equipment, User } from "../models/index.js";


//! ++++++++++++ CRUD equipment +++++++++++++++++++++++++++++++++

//! =========== ENDPOINT ====================================

//! ------------ C ( CREATE ) --------------------------------

//? CREAR DATO

const create    = async (data) => {
    const equipment  = await Equipment.create(data)
    return equipment;
}

//! ----------- R ( READ ) ----------------------------------

//? LISTA DE DATOS

const getAll    = async () => {
    const equipments = await Equipment.findAll({ where: { is_active: true } }); 
    return equipments
};

//? BUSCAR POR UBICACIÓN ( para los campos escritos en el parte )

const findByLocation = async ({center, installation, machine, component}) => {
    const equipment = await Equipment.findOne({    
        where: { center, installation, machine, component }
    });
    return equipment;
};

//? DATO INDIVIDUAL

const getById   = async (id) => {
    const equipment  = await Equipment.findByPk(id, {
        include: {
            model: User,
            as: "users",       

        }
    })
    return equipment;
};

//! ------------- U ( UPDATE ) -------------------------------

//? CAMBIA TODO EL DATO

const update    = async (id, data) => {
    const {center, installation, machine, component, is_active, created_at} = data;
    const equipment  = await Equipment.findByPk(id)
    if ( equipment) {
        equipment.center   = center ?? equipment.center;           
        equipment.installation  = installation ?? equipment.installation;
        equipment.machine = machine ?? equipment.machine;
        equipment.component   = component ?? equipment.component;
        const active = Array.isArray(is_active) ? is_active.includes("true") : is_active === "true" || is_active === true; 
        equipment.is_active = is_active === undefined ? equipment.is_active : active; 
        equipment.created_at = created_at ?? equipment.created_at;
        await equipment.save();
        return equipment ;
    } else {
        return null;
    }
};

const modify    = async (id, data) => {
    const {center, installation, machine, component, is_active, created_at} = data;
    const equipment  = await Equipment.findByPk(id)
    if (!equipment) {
        return null
    }
    equipment.center   = center ?? equipment.center;
    equipment.installation  = installation ?? equipment.installation;
    equipment.machine = machine ?? equipment.machine;
    equipment.component   = component ?? equipment.component;
    const active = Array.isArray(is_active) ? is_active.includes("true") : is_active === "true" || is_active === true; 
    equipment.is_active = is_active === undefined ? equipment.is_active : active; 
    equipment.created_at = created_at ?? equipment.created_at;
    await equipment.save();
    return equipment;
}

//! ------------ D ( DELETE ) ---------------------------------

//? BAJA DEL DATO (  no se borra, se desactiva )

const remove = async (id) => {
    const equipment = await Equipment.findByPk(id);  
    if (equipment) {
        equipment.is_active = false;         
        await equipment.save();              
        return equipment;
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
