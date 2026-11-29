/**
 * @fileoverview Declara las rutas protegidas de partes de mantenimiento.
 */

import { Router } from "express";
import workReportApiController from "../../controllers/workReport.controller.js";

import { isAuthenticated } from "../../middlewares/auth.middleware.js";

const router = Router();
router.use(isAuthenticated);

//! ++++++++++++ CRUD workReport +++++++++++++++++++++++++++++++++

//! =========== ENDPOINT ====================================

//! ------------ C ( CREATE ) -------------------------------

//? CREAR DATO

router.post("/", workReportApiController.create);

//! ----------- R ( READ ) ----------------------------------

//? LISTA DE DATOS

router.get("/", workReportApiController.getAll);


//? DATO INDIVIDUAL

router.get("/:id", workReportApiController.getById);

//! ------------- U ( UPDATE ) -------------------------------

//? CAMBIA TODO EL DATO 

router.put("/:id", workReportApiController.update)

//? CAMBIA PARTE DEL DATO

router.patch("/:id", workReportApiController.modify)

//! ------------ D ( DELETE ) ---------------------------------

//? BORRADO DEL DATO

router.delete("/:id", workReportApiController.remove)

export default router;
