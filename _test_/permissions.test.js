
import { describe, it, expect } from "vitest";
import { Types } from "mongoose";
import { isOwnerOrAdmin } from "../src/utils/permissions.js";
import { dude, felas, pman } from "./helpers.js";

// Un bug cuyo autor es dude (en la base de datos el autor es un ObjectId)
const dudeId = new Types.ObjectId(dude._id);

describe("isOwnerOrAdmin", () => {
  it("el autor puede", () => {
    expect(isOwnerOrAdmin(dude, dudeId)).toBe(true);
  });

  it("otro usuario no puede", () => {
    expect(isOwnerOrAdmin(felas, dudeId)).toBe(false);
  });

  it("un admin puede aunque no sea el autor", () => {
    expect(isOwnerOrAdmin(pman, dudeId)).toBe(true);
  });

  it("funciona también si el id del autor llega como string", () => {
    expect(isOwnerOrAdmin(dude, dude._id)).toBe(true);
    expect(isOwnerOrAdmin(felas, dude._id)).toBe(false);
  });
});