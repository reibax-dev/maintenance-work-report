/**
 * @fileoverview Comprueba que el logout elimina la cookie de autenticación.
 */

import { describe, it, expect } from "vitest";
import authController from "../src/controllers/auth.controller.js";
import { mockReq, mockRes } from "./helpers.js";

describe("logout", () => {
  it("clears the token cookie and returns a confirmation message", () => {
    const res = mockRes();
    authController.logout(mockReq(), res);

    expect(res.clearCookie).toHaveBeenCalledWith("token", expect.objectContaining({ httpOnly: true }));
    expect(res.json).toHaveBeenCalledWith({ message: "Sesión cerrada" });
  });
});
