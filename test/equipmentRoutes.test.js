/**
 * @fileoverview Comprueba qué operaciones sobre equipos requieren el rol admin.
 */

import { describe, expect, it } from "vitest";
import equipmentRouter from "../src/routes/api/equipment.router.js";
import { isAuthenticated, isAdmin } from "../src/middlewares/auth.middleware.js";

const handlersFor = method => {
  const layer = equipmentRouter.stack.find(layer => layer.route?.methods[method]);
  return layer?.route.stack.map(entry => entry.handle) ?? [];
};

describe("equipment route permissions", () => {
  it("requires authentication for every equipment route", () => {
    expect(equipmentRouter.stack[0].handle).toBe(isAuthenticated);
  });

  it("allows an authenticated user to create equipment", () => {
    expect(handlersFor("post")).toHaveLength(1);
    expect(handlersFor("post")).not.toContain(isAdmin);
  });

  it.each(["put", "patch", "delete"])("keeps %s restricted to admin", method => {
    expect(handlersFor(method)).toContain(isAdmin);
  });
});
