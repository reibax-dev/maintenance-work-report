/**
 * @fileoverview Comprueba los turnos válidos e inválidos del esquema de partes.
 */

import { describe, expect, it } from "vitest";
import { WorkReportModel } from "../src/models/workReport.model.js";

describe("work report shift validation", () => {
    it.each(["manana", "tarde", "noche"])("accepts the %s shift", async shift => {
        await expect(new WorkReportModel({ shift }).validate(["shift"])).resolves.toBeUndefined();
    });

    it("rejects an unknown shift", async () => {
        const report = new WorkReportModel({ shift: "unknown" });
        await expect(report.validate(["shift"])).rejects.toMatchObject({
            errors: { shift: { kind: "enum", value: "unknown" } },
        });
    });
});
