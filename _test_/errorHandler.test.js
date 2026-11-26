
import { describe, it, expect, vi } from "vitest";
import mongoose from "mongoose";
import { errorHandler } from "../src/middlewares/error.middleware.js"
import { HttpError } from "../src/utils/HttpError.js";
import { WorkReportModel } from "../src/models/workReport.model.js"
import { EquipmentModel } from "../src/models/equipment.model.js"

/**
 *! Pasa un error por el errorHandler y devuelve el status y el body de la respuesta 
 */
function handle(error ) {
    const res = mockRes();
    errorHandler ( error, mockReq(), res, mockNext());
    return { status: res.status.mock.calls[0][0], body: res.json.mock.calls[0][0] };
}

describe ("errorHandler", () => {
    it ( "HttpError - message and cod", () => {             
        const { status, body } = handle ( new HttpError ( 403, " Forbidden "));
        expect (status).toBe(403);
        expect(body).toEqual({ error: "Forbidden"});
    })

    it (" Error mongoose validation - 400 ", async () => {
        const error = await new WorkReportModel({workReportSchema}).validate().catch((w) => w);
        const { status, body } = handle (error);
        expect(status).toBe(400);
        expect(body.details.name).toBe("It is Mandatory");
        expect(body.details.work_performed).toBe("Report Mandatory");
    })

    it (" Error mongoose validation - 400 ", async () => {
        const error = await new EquipmentModel({equipmentSchema}).validate().catch((w) => w);
        const { status, body } = handle (error);
        expect(status).toBe(400);
        expect(body.details.name).toBe("It is Mandatory");
        expect(body.details.work_performed).toBe("Report Mandatory");
    })

    it("Uncorrect Id (CastError) - 400", () => {
        const { status } = handle(new mongoose.Error.CastError("ObjectId", "_id"));
        expect(status).toBe(400);
    });

    it("email repeated (code 11000) - 409 ", () => {
        const error = Object.assign(new Error("duplicate key"), { code: 11000, keyValue: { email: "Duta@duta.com" } });
        const { status, body } = handle(error);
        expect(status).toBe(409);
        expect(body.error).toContain("email");
    });

    it("JSON error 400", () => {
        const error = Object.assign(new SyntaxError("Unexpected token"), { type: "entity.parse.failed" });
        expect(handle(error).status).toBe(400);
    }); 

    it("Error Others → 500 without client details", () => {
        vi.spyOn(console, "error").mockImplementation(() => {});
        const { status, body } = handle(new Error("passwords"));
        expect(status).toBe(500);
        expect(body).toEqual({ error: "Error server-internal " });
    });

});