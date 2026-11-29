/**
 * @fileoverview Comprueba el middleware que restringe el acceso al administrador.
 */

import { describe, it, expect } from "vitest";
import { isAdmin } from "../src/middlewares/auth.middleware.js";
import { HttpError } from "../src/utils/HttpError.js";
import { felas, pman, mockReq, mockRes, mockNext } from "./helpers.js";

describe("isAdmin", () => {
  it("returns 401 when the request has no user", () => {
    const next = mockNext();
    isAdmin(mockReq(), mockRes(), next);
    const error = next.mock.calls[0][0];
    expect(error).toBeInstanceOf(HttpError);
    expect(error.status).toBe(401);
  });

  it("returns 403 for a regular user", () => {
    const next = mockNext();
    isAdmin(mockReq({ user: felas }), mockRes(), next);
    expect(next.mock.calls[0][0].status).toBe(403);
  });

  it("calls next for an administrator", () => {
    const next = mockNext();
    isAdmin(mockReq({ user: pman }), mockRes(), next);
    expect(next).toHaveBeenCalledWith();
  });

  it("delegates the response to the error handler",() => {
    const res = mockRes();
    isAdmin(mockReq({ user: felas }), res, mockNext());
    expect(res.status).not.toHaveBeenCalled();
  });
});
