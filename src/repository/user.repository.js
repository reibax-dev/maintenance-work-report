

import { User } from "../models/index.js";


//! ++++++++++++ CRUD USER +++++++++++++++++++++++++++++++++

//! =========== ENDPOINT ====================================

//! ------------ C ( CREATE ) --------------------------------

//? CREAR DATO

const create = async (data) => {
    return User.create(data);
};

//! ----------- R ( READ ) ----------------------------------

//? LISTA DE DATOS

const getAll    = async () => {
    const users = await User.find();
    return users
};

//? DATO INDIVIDUAL

const getById = async (id) => {
    return User.findById(id);
};

//! ------------- U ( UPDATE ) -------------------------------

//? CAMBIA TODO EL DATO

const update    = async (id, data) => {
    const {username, email, password_hash, role, is_active, created_at} = data;
    const user  = await User.findById(id)
    if ( user) {
        user.username       = username ?? user.username; 
        user.email          = email ?? user.email;
        user.password_hash  = password_hash ?? user.password_hash;
        user.role           = role ?? user.role;

        const active = Array.isArray(is_active) ? is_active.includes("true") : is_active === "true" || is_active === true; 
        user.is_active      = is_active === undefined ? user.is_active : active; 
        user.created_at     = created_at ?? user.created_at;
        await user.save();
        return user ;
    } else {
        return null;
    }
};

const modify    = async (id, data) => {
    const {username, email, password_hash, role, is_active, created_at} = data;
    const user  = await User.findById(id)
    if (!user) {
        return null
    }
    user.username       = username ?? user.username;
    user.email          = email ?? user.email;
    user.password_hash  = password_hash ?? user.password_hash;
    user.role           = role ?? user.role;

    const active = Array.isArray(is_active) ? is_active.includes("true") : is_active === "true" || is_active === true;
    user.is_active      = is_active === undefined ? user.is_active : active; 
    user.created_at     = created_at ?? user.created_at;
    await user.save();
    return user;
}

//! ------------ D ( DELETE ) ---------------------------------

//? BAJA DEL DATO ( no se borra, se desactiva )

const remove    = async (id) => {
    const user  = await User.findById(id); 
    if  (user ) {  
        user.is_active = false;         
        await user.save();              
        return user;
    }
    return null;
};


const getByEmailForLogin = (email) => User.findOne({ email: email.trim().toLowerCase() }).select("+password_hash");

export default {
    getByEmailForLogin,
    create,
    getAll,
    getById,
    update,
    modify,
    remove
};
