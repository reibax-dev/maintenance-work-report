

import equipmentRepository from "../../repositories/equipment.repository.js"; //* Corregido: antes importaba el array equipments de models/index.js


//! ++++++++++++ CRUD equipment +++++++++++++++++++++++++++++++++

//! =========== ENDPOINT ====================================

//! ------------ C ( CREATE ) --------------------------------

//? CREAR DATO

const create    = async (req, res) => {
    const equipment  = await equipmentRepository.create(req.body)
    res.status(201).json({data: equipment})
}

//! ----------- R ( READ ) ----------------------------------

//? LISTA DE DATOS

const getAll    = async (req, res) => {
    const equipments = await equipmentRepository.getAll();
    res.json ({ data: equipments });
};


//? DATO INDIVIDUAL

const getById   = async (req, res) => {
    const id    = parseInt(req.params.id, 10);
    const equipment  = await equipmentRepository.getById(id)
    if (!equipment) {
        return res.status(404).json({ error: "Equipo no encontrado" }); //* Corregido: el 404 iba después del res.json
    }
    res.json({data: equipment})
};

//! ------------- U ( UPDATE ) -------------------------------

//? CAMBIA TODO EL DATO

const update    = async (req, res) => {
    const id    = parseInt(req.params.id, 10);
    const equipment  = await equipmentRepository.update(id, req.body)
    if (!equipment) {
        return res.status(404).json({ error: "Equipo no encontrado" }); //* Corregido: el 404 iba después del res.json
    }
    res.json({data:equipment});
};

//? CAMBIA PARTE DEL DATO

const modify    = async (req, res) => {
    const id    = parseInt(req.params.id, 10);
    const equipment  = await equipmentRepository.modify(id, req.body)
    if (!equipment) {
        return res.status(404).json({ error: "Equipo no encontrado" }); //* Corregido: el 404 iba después del res.json
    }
    res.json({data:equipment});
};

//! ------------ D ( DELETE ) ---------------------------------

//? BAJA DEL DATO ( memory.md: se desactiva, no se borra )

const remove = async (req, res) => {
    const id = parseInt(req.params.id, 10);
    const equipment = await equipmentRepository.remove(id);
    if (!equipment) {
        return res.status(404).json({ error: "Equipo no encontrado" }); //* Corregido: antes respondía 200 con data: null
    }
    res.json ({data: equipment})
};

export default {
    create,
    getAll,
    getById,
    update,
    modify,
    remove
};
