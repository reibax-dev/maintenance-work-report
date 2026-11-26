

import mongoose from "mongoose";
import workReportRepository from "../../repository/workReport.repository.js"; 


//! ++++++++++++ CRUD workReports +++++++++++++++++++++++++++++++++

//! =========== ENDPOINT ====================================

//! ------------ C ( CREATE ) --------------------------------

//? CREAR DATO

const create            = async (req, res) => {
    const workReports   = await workReportRepository.create(req.body, req.user)
    res.status(201).json({data: workReports})
}

//! ----------- R ( READ ) ----------------------------------

//? LISTA DE DATOS

const getAll            = async (req, res) => {
    const workReportss  = await workReportRepository.getAll();
    res.json ({ data: workReportss });
};


//? DATO INDIVIDUAL

const getById           = async (req, res) => {
    const { id }        = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
        return res.status(400).json({ error: "Invalid work report ID" });
    }
    const workReports   = await workReportRepository.getById(id)
    if (!workReports) {
        return res.status(404).json({ error: "Work Report Not Found" }); 
    }
    res.json({data: workReports})
};

//! ------------- U ( UPDATE ) -------------------------------

//? CAMBIA TODO EL DATO

const update            = async (req, res) => {
    const { id }        = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
        return res.status(400).json({ error: "Invalid work report ID" });
    }
    const workReports   = await workReportRepository.update(id, req.body, req.user)
    if (!workReports) {
        return res.status(404).json({ error: "Work Report Not Found" }); 
    }
    res.json({data:workReports});
};

//? CAMBIA PARTE DEL DATO

const modify            = async (req, res) => {
    const { id }        = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
        return res.status(400).json({ error: "Invalid work report ID" });
    }
    const workReports   = await workReportRepository.modify(id, req.body, req.user)
    if (!workReports) {
        return res.status(404).json({ error: "Work Report Not Found" }); 
    }
    res.json({data:workReports});
};

//! ------------ D ( DELETE ) ---------------------------------

//? BORRADO DEL DATO

const remove            = async (req, res) => {
    const { id }        = req.params;
    if (!mongoose.isObjectIdOrHexString(id)) {
        return res.status(400).json({ error: "Invalid work report ID" });
    }
    const workReports   = await workReportRepository.remove(id, req.user);
    if (!workReports) {
        return res.status(404).json({ error: "Work Report Not Found" }); 
    }
    res.json ({data: workReports})
};

export default {
    create,
    getAll,
    getById,
    update,
    modify,
    remove
};
