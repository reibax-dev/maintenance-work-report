/**
 * @fileoverview Comprueba los códigos HTTP del manejador central de errores.
 */

import { afterEach, describe, expect, it, vi } from "vitest";
import mongoose from "mongoose";
import { errorHandler } from "../src/middlewares/error.middleware.js";
import { HttpError } from "../src/utils/HttpError.js";
import { WorkReportModel } from "../src/models/workReport.model.js";
import { EquipmentModel } from "../src/models/equipment.model.js";
import { mockNext, mockReq, mockRes } from "./helpers.js";

function handle(error) {
    const res = mockRes();
    errorHandler(error, mockReq(), res, mockNext());
    return { status: res.status.mock.calls[0][0], body: res.json.mock.calls[0][0] };
}

describe("errorHandler", () => {
    afterEach(() => vi.restoreAllMocks());

    it("preserves the status and message of an HttpError", () => {
        expect(handle(new HttpError(403, "Forbidden"))).toEqual({
            status: 403, body: { error: "Forbidden" },
        });
    });

    it.each([
        ["work report", WorkReportModel, "work_performed"],
        ["equipment", EquipmentModel, "machine"],
    ])("returns 400 and field details for invalid %s data", async (_, Model, field) => {
        const error = await new Model().validate().catch(error => error);
        expect(error).toBeInstanceOf(mongoose.Error.ValidationError);
        const { status, body } = handle(error);
        expect(status).toBe(400);
        expect(body.details[field]).toBe(error.errors[field].message);
    });

    it("returns 400 for an invalid ObjectId", () => {
        expect(handle(new mongoose.Error.CastError("ObjectId", "invalid", "_id")).status).toBe(400);
    });

    it("returns 409 and identifies the duplicate field", () => {
        const error = Object.assign(new Error("duplicate key"), { code: 11000, keyValue: { email: "demo@example.test" } });
        const { status, body } = handle(error);
        expect(status).toBe(409);
        expect(body.error).toContain("email");
    });

    it("returns 400 for malformed JSON", () => {
        const error = Object.assign(new SyntaxError("Unexpected token"), { type: "entity.parse.failed" });
        expect(handle(error).status).toBe(400);
    });

    it("returns 500 without exposing internal details", () => {
        vi.spyOn(console, "error").mockImplementation(() => {});
        expect(handle(new Error("private details"))).toEqual({
            status: 500, body: { error: "Internal Server Error" },
        });
    });
});
