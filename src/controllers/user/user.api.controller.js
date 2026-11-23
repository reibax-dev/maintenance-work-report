

import mongoose from "mongoose";
import userRepository from "../../repository/user.repository.js";


//! ++++++++++++ CRUD USER +++++++++++++++++++++++++++++++++

//! =========== ENDPOINT ====================================

//! ------------ C ( CREATE ) --------------------------------

//? CREAR DATO

const create    = async (req, res) => {
    const {username, email, password_hash} = req.body;   
    if (!username || !email || !password_hash) {
        return res.status(400).json({ error: "username, email y password_hash are mandatory" }); 
    }
    const user  = await userRepository.create(req.body)
    res.status(201).json({data: user})
}

//! ----------- R ( READ ) ----------------------------------

//? LISTA DE DATOS

const getAll    = async (req, res) => {
    const users = await userRepository.getAll();
    res.json ({ data: users });
};


//? DATO INDIVIDUAL

const getById       = async (req, res) => {
    const { id }    = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
        return res.status(400).json({ error: "Invalid user ID" });
    }
    const user      = await userRepository.getById(id)
    if (!user) {
        return res.status(404).json({ error: "User Not Found" }); 
    }
    res.json({data: user})
};

//! ------------- U ( UPDATE ) -------------------------------

//? CAMBIA TODO EL DATO

const update        = async (req, res) => {
    const { id }    = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
        return res.status(400).json({ error: "Invalid user ID" });
    }
    const user      = await userRepository.update(id, req.body)
    if (!user) {
        return res.status(404).json({ error: "User Not Found" }); 
    }
    res.json({data:user});
};

//? CAMBIA PARTE DEL DATO

const modify        = async (req, res) => {
    const { id }    = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
        return res.status(400).json({ error: "Invalid user ID" });
    }
    const user      = await userRepository.modify(id, req.body)
    if (!user) {
        return res.status(404).json({ error: "User Not Found" });
    }
    res.json({data:user});
};

//! ------------ D ( DELETE ) ---------------------------------

//? BAJA DEL DATO ( memory.md: se desactiva, no se borra )

const remove        = async (req, res) => {
    const { id }    = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
        return res.status(400).json({ error: "Invalid user ID" });
    }
    const user      = await userRepository.remove(id);
    if (!user) {
        return res.status(404).json({ error: "User Not Found" }); 
    }
    res.json ({data: user})
};

export default {
    create,
    getAll,
    getById,
    update,
    modify,
    remove
};
