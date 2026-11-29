/**
 * @fileoverview Comprueba el login por nombre de usuario y la respuesta de autenticación.
 */

import { afterEach, describe, expect, it, vi } from "vitest";
import bcrypt from "bcrypt";
import authController from "../src/controllers/auth.controller.js";
import userRepository from "../src/repository/user.repository.js";

afterEach(() => vi.restoreAllMocks());

describe("login with username", () => {
  it("authenticates a user by username and returns a token", async () => {
    const user = {
      _id: { toString: () => "507f1f77bcf86cd799439011" },
      username: "admin",
      email: "admin@reibax.com",
      role: "admin",
      password_hash: bcrypt.hashSync("administrador", 4),
    };
    const lookup = vi.spyOn(userRepository, "getByUsernameForLogin").mockResolvedValue(user);
    const res = { cookie: vi.fn(), json: vi.fn() };

    await authController.login({ body: { username: "admin", password: "administrador" } }, res);

    expect(lookup).toHaveBeenCalledWith("admin");
    expect(res.cookie).toHaveBeenCalledWith("token", expect.any(String), expect.objectContaining({ httpOnly: true }));
    expect(res.json).toHaveBeenCalledWith({ data: { token: expect.any(String), user } });
  });

  it("does not accept email in place of username", async () => {
    const lookup = vi.spyOn(userRepository, "getByUsernameForLogin");
    await expect(authController.login({ body: { email: "admin@reibax.com", password: "administrador" } }, {}))
      .rejects.toMatchObject({ status: 400 });
    expect(lookup).not.toHaveBeenCalled();
  });
});
