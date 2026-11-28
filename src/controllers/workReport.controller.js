/**
 * @fileoverview Recibe las peticiones de partes de mantenimiento y devuelve las respuestas HTTP.
 */

import { HttpError } from "../utils/HttpError.js";
import mongoose from "mongoose";
import workReportRepository from "../repository/workReport.repository.js"; 

/** Crea el parte. */
const create = async (req, res) => {
    const report = await workReportRepository.create(req.body, req.user)
    res.status(201).json({data: report})
}

/** Lista los registros de parte. */
const getAll = async (req, res) => {
    const reports = await workReportRepository.getAll();
    res.json({ data: reports });

};

/** Consulta el parte. */
const getById = async (req, res) => {
    const { id }        = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
        throw new HttpError(400, "Invalid work report ID");
    }
    const report = await workReportRepository.getById(id)
    if (!report) {
        throw new HttpError(404, "Work Report Not Found"); 
    }
    res.json({ data: report });
};

/** Actualiza el parte. */
const update = async (req, res) => {
    const { id }        = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
        throw new HttpError(400, "Invalid work report ID");
    }
    const report = await workReportRepository.update(id, req.body, req.user)
    if (!report) {
        throw new HttpError(404, "Work Report Not Found"); 
    }
    res.json({ data: report });

};

/** Modifica campos del parte. */
const modify = async (req, res) => {
    const { id }        = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
        throw new HttpError(400, "Invalid work report ID");
    }
    const report = await workReportRepository.modify(id, req.body, req.user)
    if (!report) {
        throw new HttpError(404, "Work Report Not Found"); 
    }
    res.json({ data: report });

};

/** Elimina el parte. */
const remove = async (req, res) => {
    const { id }        = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
        throw new HttpError(400, "Invalid work report ID");
    }
    const report = await workReportRepository.remove(id, req.user);
    if (!report) {
        throw new HttpError(404, "Work Report Not Found"); 
    }
    res.json({ data: report });
};

export default {
    create,
    getAll,
    getById,
    update,
    modify,
    remove
};
