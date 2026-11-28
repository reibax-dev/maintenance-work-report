import { HttpError } from "../utils/HttpError.js";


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
    const {username, email, password_hash, role, created_at} = data;
    const user  = await User.findById(id)
    if ( user) {
        user.username       = username ?? user.username; 
        user.email          = email ?? user.email;
        user.password_hash  = password_hash ?? user.password_hash;
        user.role           = role ?? user.role;
        user.created_at     = created_at ?? user.created_at;
        await user.save();
        return user ;
    } else {
        return null;
    }
};

const modify    = async (id, data) => {
    const {username, email, password_hash, role, created_at} = data;
    const user  = await User.findById(id)
    if (!user) {
        return null
    }
    user.username       = username ?? user.username;
    user.email          = email ?? user.email;
    user.password_hash  = password_hash ?? user.password_hash;
    user.role           = role ?? user.role;
    user.created_at     = created_at ?? user.created_at;
    await user.save();
    return user;
}

//! ------------ D ( DELETE ) ---------------------------------

//? El borrado se habilitará al conservar los datos históricos del parte.

const remove = async () => {
    throw new HttpError(409, "Deletion is unavailable until historical report data is preserved");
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
