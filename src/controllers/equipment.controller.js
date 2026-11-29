/**
 * @fileoverview Recibe las peticiones de equipos y devuelve las respuestas HTTP.
 */

import { HttpError } from "../utils/HttpError.js";
import mongoose from "mongoose";
import equipmentRepository from "../repository/equipment.repository.js"; 

/** Crea el equipo. */
const create = async (req, res) => {
    const equipment = await equipmentRepository.create(req.body)
    res.status(201).json({data: equipment})
}

/** Lista los registros de equipo. */
const getAll = async (req, res) => {
    const equipments = await equipmentRepository.getAll();
    res.json({ data: equipments });

};

/** Consulta el equipo. */
const getById = async (req, res) => {
    const { id }        = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
        throw new HttpError(400, "Invalid equipment ID");
    }
    const equipment = await equipmentRepository.getById(id)
    if (!equipment) {
        throw new HttpError(404, "Equipment Not Found"); 
    }
    res.json({ data: equipment });
};

/** Actualiza el equipo. */
const update = async (req, res) => {
    const { id }        = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
        throw new HttpError(400, "Invalid equipment ID");
    }
    const equipment = await equipmentRepository.update(id, req.body)
    if (!equipment) {
        throw new HttpError(404, "Equipment Not Found"); 
    }
    res.json({ data: equipment });

};

/** Modifica campos del equipo. */
const modify = async (req, res) => {
    const { id }        = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
        throw new HttpError(400, "Invalid equipment ID");
    }
    const equipment = await equipmentRepository.modify(id, req.body)
    if (!equipment) {
        throw new HttpError(404, "Equipment Not Found"); 
    }
    res.json({ data: equipment });

};

/** Elimina un equipo conservando su ubicación en los partes. Solo admin. */
const remove = async (req, res) => {
    const { id }    = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
        throw new HttpError(400, "Invalid equipment ID");
    }
    const equipment = await equipmentRepository.remove(id);
    if (!equipment) {
        throw new HttpError(404, "Equipment Not Found"); 
    }
    res.json({ data: equipment });
};

export default {
    create,
    getAll,
    getById,
    update,
    modify,
    remove
};
