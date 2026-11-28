/**
 * @fileoverview Comprueba la función que autoriza al propietario o al administrador.
 */

import { describe, it, expect } from "vitest";
import { Types } from "mongoose";
import { isOwnerOrAdmin } from "../src/utils/permissions.js";
import { dude, felas, pman } from "./helpers.js";

// Un parte cuyo autor es dude (en la base de datos el autor es un ObjectId)
const dudeId = new Types.ObjectId(dude._id);

describe("isOwnerOrAdmin", () => {
  it("allows the owner", () => {
    expect(isOwnerOrAdmin(dude, dudeId)).toBe(true);
  });

  it("rejects another user", () => {
    expect(isOwnerOrAdmin(felas, dudeId)).toBe(false);
  });

  it("allows an administrator who is not the owner", () => {
    expect(isOwnerOrAdmin(pman, dudeId)).toBe(true);
  });

  it("accepts a string owner ID", () => {
    expect(isOwnerOrAdmin(dude, dude._id)).toBe(true);
    expect(isOwnerOrAdmin(felas, dude._id)).toBe(false);
  });
});
