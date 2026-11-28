/**
 * @fileoverview Agrupa los routers de autenticación, equipos, partes y usuarios bajo la API.
 */

import { Router } from "express";
import authRouter from "./api/auth.router.js";
import equipmentRouter from "./api/equipment.router.js";
import workReportRouter from "./api/workReport.router.js";
import userRouter from "./api/user.router.js";

const router = Router();

router.use( "/auth.router", authRouter);
router.use("/equipment", equipmentRouter);
router.use("/workReport", workReportRouter);
router.use("/users", userRouter);

export default router;
