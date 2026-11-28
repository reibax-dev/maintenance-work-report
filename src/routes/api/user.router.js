/**
 * @fileoverview Declara las rutas de usuarios reservadas al administrador.
 */

import { Router } from "express";
import userController from "../../controllers/user.controller.js";
import { isAuthenticated, isAdmin } from "../../middlewares/auth.middleware.js";

const router = Router();
router.use(isAuthenticated, isAdmin);
router.get("/", userController.getAll);
router.get("/:id", userController.getById);
router.delete("/:id", userController.remove);

export default router;
