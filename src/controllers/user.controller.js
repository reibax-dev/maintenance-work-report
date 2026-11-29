/**
 * @fileoverview Gestiona las respuestas HTTP de consulta y borrado de usuarios.
 */

import { HttpError } from "../utils/HttpError.js";
import mongoose from "mongoose";
import userRepository from "../repository/user.repository.js";

/** Crea el usuario. */
const create = async (req, res) => {
    const {username, email, password_hash} = req.body ?? {};   
    if (!username || !email || !password_hash) {
        throw new HttpError(400, "username, email y password_hash are mandatory"); 
    }
    const user = await userRepository.create(req.body)
    res.status(201).json({data: user})
}

/** Lista los registros de usuario. */
const getAll = async (req, res) => {
    const users = await userRepository.getAll();
    res.json({ data: users });

};

/** Consulta el usuario. */
const getById = async (req, res) => {
    const { id }    = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
        throw new HttpError(400, "Invalid user ID");
    }
    const user = await userRepository.getById(id)
    if (!user) {
        throw new HttpError(404, "User Not Found"); 
    }
    res.json({ data: user });
};

/** Actualiza el usuario. */
const update = async (req, res) => {
    const { id }    = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
        throw new HttpError(400, "Invalid user ID");
    }
    const user = await userRepository.update(id, req.body)
    if (!user) {
        throw new HttpError(404, "User Not Found"); 
    }
    res.json({ data: user });

};

/** Modifica campos del usuario. */
const modify = async (req, res) => {
    const { id }    = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
        throw new HttpError(400, "Invalid user ID");
    }
    const user = await userRepository.modify(id, req.body)
    if (!user) {
        throw new HttpError(404, "User Not Found");
    }
    res.json({ data: user });

};

/** Elimina un usuario conservando el nombre en sus partes históricos. Solo admin. */
const remove = async (req, res) => {
    const { id }    = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
        throw new HttpError(400, "Invalid user ID");
    }
    const user = await userRepository.remove(id);
    if (!user) {
        throw new HttpError(404, "User Not Found"); 
    }
    res.json({ data: user });
};

export default {
    create,
    getAll,
    getById,
    update,
    modify,
    remove
};
