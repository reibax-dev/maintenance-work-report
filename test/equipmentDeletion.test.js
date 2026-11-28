/**
 * @fileoverview Comprueba que el borrado de equipos conserva la ubicación en los partes.
 */

import { afterEach, describe, expect, it, vi } from "vitest";
import { Equipment, WorkReports } from "../src/models/index.js";
import equipmentRepository from "../src/repository/equipment.repository.js";

afterEach(() => vi.restoreAllMocks());

describe("delete equipment while preserving report locations", () => {
  it  ("copies the location into older reports before deleting the equipment", 
    async () => {
        const equipment = { _id: "507f1f77bcf86cd799439012", center: "Acería", installation: "Horno", machine: "Motor", component: "", deleteOne: vi.fn() };
        vi.spyOn(Equipment, "findById").mockResolvedValue(equipment);
        const updateMany = vi.spyOn(WorkReports, "updateMany").mockResolvedValue({ modifiedCount: 2 });
        vi.spyOn(WorkReports, "exists").mockResolvedValue(null);
    await expect(equipmentRepository.remove(equipment._id)).resolves.toBe(equipment);
        expect(updateMany).toHaveBeenCalledWith(
          expect.objectContaining({ equipment_id: equipment._id }),
          { $set: { equipment_location: { center: "Acería", installation: "Horno", machine: "Motor", component: "" } } },
        );
        expect(updateMany.mock.invocationCallOrder[0]).toBeLessThan(equipment.deleteOne.mock.invocationCallOrder[0]);
  });

  it("keeps the equipment if a report still lacks its location", async () => {
    const equipment = { _id: "507f1f77bcf86cd799439012", center: "Acería", installation: "Horno", machine: "Motor", deleteOne: vi.fn() };
    vi.spyOn(Equipment, "findById").mockResolvedValue(equipment);
    vi.spyOn(WorkReports, "updateMany").mockResolvedValue({ modifiedCount: 0 });
    vi.spyOn(WorkReports, "exists").mockResolvedValue({ _id: "report" });
    await expect(equipmentRepository.remove(equipment._id)).rejects.toMatchObject({ status: 409 });
    expect(equipment.deleteOne).not.toHaveBeenCalled();
  });
});
