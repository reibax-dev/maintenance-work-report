/**
 * @fileoverview Declara las rutas de equipos y sus requisitos de autenticación y rol.
 */

import { Router } from "express";
import equipmentApiController from "../../controllers/equipment.controller.js";

import { isAuthenticated, isAdmin } from "../../middlewares/auth.middleware.js";

const router = Router();
router.use(isAuthenticated);

//! ++++++++++++ CRUD equipment +++++++++++++++++++++++++++++++++

//! =========== ENDPOINT ====================================

//! ------------ C ( CREATE ) -------------------------------

//? CREAR DATO

router.post("/", isAdmin, equipmentApiController.create);

//! ----------- R ( READ ) ----------------------------------

//? LISTA DE DATOS

router.get("/", equipmentApiController.getAll);


//? DATO INDIVIDUAL

router.get("/:id", equipmentApiController.getById);

//! ------------- U ( UPDATE ) -------------------------------

//? CAMBIA TODO EL DATO 

router.put("/:id", isAdmin, equipmentApiController.update)

//? CAMBIA PARTE DEL DATO

router.patch("/:id", isAdmin, equipmentApiController.modify)

//! ------------ D ( DELETE ) ---------------------------------

//? BORRADO DEL DATO

router.delete("/:id", isAdmin, equipmentApiController.remove)

export default router;
