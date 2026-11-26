

import { describe, it, expect } from "vitest";
import { isAdmin } from "../src/middlewares/auth.middleware.js";
import { HttpError } from "../src/utils/HttpError.js";
import { felas, pman, mockReq, mockRes, mockNext } from "./helpers.js";

describe("isAdmin", () => {
  it("Not user (not gone through isAuthenticated) - 401", () => {
    const next = mockNext();
    isAdmin(mockReq(), mockRes(), next);
    const error = next.mock.calls[0][0];
    expect(error).toBeInstanceOf(HttpError);
    expect(error.status).toBe(401);
  });

  it("user → 403", () => {
    const next = mockNext();
    isAdmin(mockReq({ user: felas }), mockRes(), next);
    expect(next.mock.calls[0][0].status).toBe(403);
  });

  it("admin → next() without error", () => {
    const next = mockNext();
    isAdmin(mockReq({ user: pman }), mockRes(), next);
    expect(next).toHaveBeenCalledWith();
  });

  it("He never answers himself: he leaves the answer to errorHandler",() => {
    const res = mockRes();
    isAdmin(mockReq({ user: felas }), res, mockNext());
    expect(res.status).not.toHaveBeenCalled();
  });
});