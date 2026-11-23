
import { Router } from "express";
// import { equipments } from "../../models/index.js";
import equipmentApiController from "../../controllers/equipment/equipment.api.controller.js";

const router    = Router();

//! ++++++++++++ CRUD equipment +++++++++++++++++++++++++++++++++

//! =========== ENDPOINT ====================================

//! ------------ C ( CREATE ) -------------------------------

//? CREAR DATO

router.post("/", equipmentApiController.create);

//! ----------- R ( READ ) ----------------------------------

//? LISTA DE DATOS

router.get("/", equipmentApiController.getAll);


//? DATO INDIVIDUAL

router.get("/:id", equipmentApiController.getById);

//! ------------- U ( UPDATE ) -------------------------------

//? CAMBIA TODO EL DATO 

router.put("/:id", equipmentApiController.update)

//? CAMBIA PARTE DEL DATO

router.patch("/:id", equipmentApiController.modify)

//! ------------ D ( DELETE ) ---------------------------------

//? BORRADO DEL DATO

router.delete("/:id", equipmentApiController.remove)

export default router;