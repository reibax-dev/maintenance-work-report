import { describe, it, expect } from "vitest";
import jwt from "jsonwebtoken";
import { isAuthenticated } from "../src/middlewares/auth.middleware.js";
import { env } from "../src/config/env.js";
import { HttpError } from "../src/utils/HttpError.js";
import { dude, felas, mockReq, mockRes, mockNext } from "./helpers.js";

// El secreto de los tests viene de vitest.config.js
const sign = (payload, secret = env.JWT_SECRET) => jwt.sign(payload, secret);

/** Ejecuta el middleware con una petición falsa y devuelve req y next */
function run(data = {}) {
  const req = mockReq(data);
  const next = mockNext();
  isAuthenticated(req, mockRes(), next);
  return { req, next };
}

describe("isAuthenticated with the Authorization header", () => {
  it("returns 401 without a header or cookie", () => {
    const { next } = run();
    const error = next.mock.calls[0][0];
    expect(error).toBeInstanceOf(HttpError);
    expect(error.status).toBe(401);
  });

  it("returns 401 without the Bearer prefix", () => {
    const { next } = run({ headers: { authorization: sign(dude) } });
    expect(next.mock.calls[0][0].status).toBe(401);
  });

  it("rejects a token signed with another secret and leaves req.user unset", () => {
    const { req, next } = run({ headers: { authorization: `Bearer ${sign(dude, "otro-secreto")}` } });
    expect(next.mock.calls[0][0].status).toBe(401);
    expect(req.user).toBeUndefined();
  });

  it("returns 401 for an expired token", () => {
    const expired = sign({ ...dude, exp: Math.floor(Date.now() / 1000) - 60 });
    const { next } = run({ headers: { authorization: `Bearer ${expired}` } });
    expect(next.mock.calls[0][0].status).toBe(401);
  });

  it("returns 401 for a malformed token", () => {
    const { next } = run({ headers: { authorization: "Bearer esto-no-es-un-token" } });
    expect(next.mock.calls[0][0].status).toBe(401);
  });

  it("sets req.user and calls next for a valid token", () => {
    const { req, next } = run({ headers: { authorization: `Bearer ${sign(dude)}` } });
    expect(req.user).toEqual(dude);
    expect(next).toHaveBeenCalledWith(); // sin argumentos = todo bien
  });
});

describe("isAuthenticated with a token cookie", () => {
  it("sets req.user from a valid cookie", () => {
    const { req, next } = run({ cookies: { token: sign(dude) } });
    expect(req.user).toEqual(dude);
    expect(next).toHaveBeenCalledWith();
  });

  it("returns 401 for an invalid cookie token", () => {
    const { next } = run({ cookies: { token: sign(dude, "otro-secreto") } });
    expect(next.mock.calls[0][0].status).toBe(401);
  });

  it("prefers the authorization header over the cookie", () => {
    const { req } = run({
      headers: { authorization: `Bearer ${sign(dude)}` },
      cookies: { token: sign(felas) },
    });
    expect(req.user).toEqual(dude);
  });
});