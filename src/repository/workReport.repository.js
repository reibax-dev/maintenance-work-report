

import { HttpError } from "../utils/HttpError.js";
import { isOwnerOrAdmin } from "../utils/permissions.js";
import { WorkReports } from "../models/index.js";
import userRepository from "./user.repository.js";
import equipmentRepository from "./equipment.repository.js";
import mongoose from "mongoose";


//! ++++++++++++ CRUD workReports +++++++++++++++++++++++++++++++++

//! =========== ENDPOINT ====================================

//! ------------ C ( CREATE ) --------------------------------

//? CREAR DATO

const writableFields = ["work_date", "shift", "responsible_group", "had_downtime", "cause", "work_performed", "equipment_id"];

function workFields(data) {
    const fields = {};
    for (const field of writableFields) {
        if (Object.hasOwn(data ?? {}, field)) fields[field] = data[field];
    }
    return fields;
}

async function validateEquipmentId(id) {
    if (!mongoose.isObjectIdOrHexString(id)) {
        throw new HttpError(400, "Invalid equipment ID");
    }
    if (!await equipmentRepository.getById(id)) {
        throw new HttpError(404, "Equipment Not Found");
    }
}

const create = async (data, user) => {
    const author = await userRepository.getById(user._id);
    if (!author) throw new HttpError(401, "Unauthorized");
    if (Object.hasOwn(data ?? {}, "equipment_id")) {
        await validateEquipmentId(data.equipment_id);
    }
    return WorkReports.create({
        ...workFields(data),
        created_by_user_id: author._id,
        author_username: author.username,
    });
};

//! ----------- R ( READ ) ----------------------------------

//? LISTA DE DATOS

const getAll = async () => {
    return WorkReports.find()
        .populate("equipment_id", "center installation machine component")
        .populate("created_by_user_id", "username");
};

//? DATO INDIVIDUAL

const getById = async (id) => {
    return WorkReports.findById(id)
        .populate("equipment_id", "center installation machine component")
        .populate("created_by_user_id", "username");
};

async function findForWrite(id, user) {
    const report = await WorkReports.findById(id);
    if (report && !isOwnerOrAdmin(user, report.created_by_user_id)) {
        throw new HttpError(403, "Forbidden");
    }
    return report;
}

async function update(id, data, user) {
    const report = await findForWrite(id, user);
    if (!report) return null;
    if (Object.hasOwn(data ?? {}, "equipment_id")) {
        await validateEquipmentId(data.equipment_id);
    }
    report.set(workFields(data));
    return report.save();
}

async function remove(id, user) {
    const report = await findForWrite(id, user);
    if (!report) return null;
    await report.deleteOne();
    return report;
}

export default { create, getAll, getById, update, modify: update, remove };
