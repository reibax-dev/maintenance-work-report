import { Router } from "express";
import equipmentRouter from "./api/equipment.router.js";
import workReportRouter from "./api/workReport.router.js";

const router = Router();

router.use("/equipment", equipmentRouter);
router.use("/workReport", workReportRouter);

export default router;
