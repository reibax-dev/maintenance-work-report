/**
 * @fileoverview Consulta y modifica usuarios, conservando el nombre del autor antes de borrarlos.
 */

import { HttpError } from "../utils/HttpError.js";
import { User, WorkReports } from "../models/index.js";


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

//? Conserva el nombre en los partes antiguos antes de eliminar la cuenta.
const remove = async (id) => {
    const user = await User.findById(id);
    if (!user) return null;

    const missingName = {
        created_by_user_id: user._id,
        $or: [
            { author_username: { $exists: false } },
            { author_username: null },
            { author_username: "" },
        ],
    };
    await WorkReports.updateMany(missingName, { $set: { author_username: user.username } });
    if (await WorkReports.exists(missingName)) {
        throw new HttpError(409, "Cannot delete user while reports lack an author name");
    }
    await user.deleteOne();
    return user;
};

const getByUsernameForLogin = (username) => User.findOne({ username: username.trim() }).select("+password_hash");

export default {
    getByUsernameForLogin,
    create,
    getAll,
    getById,
    update,
    modify,
    remove
};
