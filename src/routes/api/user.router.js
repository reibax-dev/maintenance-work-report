
import { Router } from "express";
import { users } from "../../models/index.js";
import userApiController from "../../controllers/user/user.api.controller.js";

const router    = Router();

//! ++++++++++++ CRUD USER +++++++++++++++++++++++++++++++++

//! =========== ENDPOINT ====================================

//! ------------ C ( CREATE ) -------------------------------

//? CREAR DATO

router.post("/", userApiController.create);

//! ----------- R ( READ ) ----------------------------------

//? LISTA DE DATOS

router.get("/", userApiController.getAll);


//? DATO INDIVIDUAL

router.get("/:id", userApiController.getById);

//! ------------- U ( UPDATE ) -------------------------------

//? CAMBIA TODO EL DATO 

router.put("/:id", userApiController.update)

//? CAMBIA PARTE DEL DATO

router.patch("/:id", userApiController.modify)

//! ------------ D ( DELETE ) ---------------------------------

//? BORRADO DEL DATO

router.delete("/:id", userApiController.remove)

export default router;