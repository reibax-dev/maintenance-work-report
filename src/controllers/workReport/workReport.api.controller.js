

import workReportRepository from "../../repositories/workReport.repository.js"; //* Corregido: antes importaba el array workReports de models/index.js


//! ++++++++++++ CRUD workReports +++++++++++++++++++++++++++++++++

//! =========== ENDPOINT ====================================

//! ------------ C ( CREATE ) --------------------------------

//? CREAR DATO

const create    = async (req, res) => {
    const workReports  = await workReportRepository.create(req.body)
    res.status(201).json({data: workReports})
}

//! ----------- R ( READ ) ----------------------------------

//? LISTA DE DATOS

const getAll    = async (req, res) => {
    const workReportss = await workReportRepository.getAll();
    res.json ({ data: workReportss });
};


//? DATO INDIVIDUAL

const getById   = async (req, res) => {
    const id    = parseInt(req.params.id, 10);
    const workReports  = await workReportRepository.getById(id)
    if (!workReports) {
        return res.status(404).json({ error: "Parte de trabajo no encontrado" }); //* Corregido: el 404 iba después del res.json
    }
    res.json({data: workReports})
};

//! ------------- U ( UPDATE ) -------------------------------

//? CAMBIA TODO EL DATO

const update    = async (req, res) => {
    const id    = parseInt(req.params.id, 10);
    const workReports  = await workReportRepository.update(id, req.body)
    if (!workReports) {
        return res.status(404).json({ error: "Parte de trabajo no encontrado" }); //* Corregido: el 404 iba después del res.json
    }
    res.json({data:workReports});
};

//? CAMBIA PARTE DEL DATO

const modify    = async (req, res) => {
    const id    = parseInt(req.params.id, 10);
    const workReports  = await workReportRepository.modify(id, req.body)
    if (!workReports) {
        return res.status(404).json({ error: "Parte de trabajo no encontrado" }); //* Corregido: el 404 iba después del res.json
    }
    res.json({data:workReports});
};

//! ------------ D ( DELETE ) ---------------------------------

//? BORRADO DEL DATO

const remove = async (req, res) => {
    const id = parseInt(req.params.id, 10);
    const workReports = await workReportRepository.remove(id);
    if (!workReports) {
        return res.status(404).json({ error: "Parte de trabajo no encontrado" }); //* Corregido: antes respondía 200 con data: null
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
