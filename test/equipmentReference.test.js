/**
 * @fileoverview Comprueba la validación y la copia histórica de equipos en los partes.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import workReportRepository from "../src/repository/workReport.repository.js";
import userRepository from "../src/repository/user.repository.js";
import equipmentRepository from "../src/repository/equipment.repository.js";
import { WorkReports } from "../src/models/index.js";

const author = { _id: "507f1f77bcf86cd799439011", username: "operario", role: "user" };
const equipmentId = "507f1f77bcf86cd799439012";
const equipment = { _id: equipmentId, center: "Acería", installation: "Horno", machine: "Motor", component: "Rotor" };

beforeEach(() => {
  vi.spyOn(userRepository, "getById").mockResolvedValue(author);
});
afterEach(() => vi.restoreAllMocks());

describe("equipment references in work reports", () => {
  it.each([
    ["invalid", "not-an-id", 400],
    ["missing", equipmentId, 404],
  ])("rejects a %s equipment when creating a report", async (_case, id, status) => {
    const lookup = vi.spyOn(equipmentRepository, "getById").mockResolvedValue(null);
    const create = vi.spyOn(WorkReports, "create");

    await expect(workReportRepository.create({ equipment_id: id }, author)).rejects.toMatchObject({ status });
    expect(create).not.toHaveBeenCalled();
    expect(lookup).toHaveBeenCalledTimes(status === 400 ? 0 : 1);
  });

  it("creates a report when the equipment exists", async () => {
    vi.spyOn(equipmentRepository, "getById").mockResolvedValue(equipment);
    const create = vi.spyOn(WorkReports, "create").mockResolvedValue({ _id: "report" });

    await workReportRepository.create({ equipment_id: equipmentId }, author);

    expect(create).toHaveBeenCalledWith(expect.objectContaining({
      equipment_id: equipmentId,
      equipment_location: { center: "Acería", installation: "Horno", machine: "Motor", component: "Rotor" },
      author_username: "operario",
    }));
  });

  it("rejects a missing equipment on update without saving the report", async () => {
    const report = { created_by_user_id: author._id, set: vi.fn(), save: vi.fn() };
    vi.spyOn(WorkReports, "findById").mockResolvedValue(report);
    vi.spyOn(equipmentRepository, "getById").mockResolvedValue(null);

    await expect(workReportRepository.update("report-id", { equipment_id: equipmentId }, author))
      .rejects.toMatchObject({ status: 404 });
    expect(report.set).not.toHaveBeenCalled();
    expect(report.save).not.toHaveBeenCalled();
  });

  it("checks ownership before revealing whether the equipment exists", async () => {
    vi.spyOn(WorkReports, "findById").mockResolvedValue({ created_by_user_id: "507f1f77bcf86cd799439013" });
    const lookup = vi.spyOn(equipmentRepository, "getById");

    await expect(workReportRepository.modify("report-id", { equipment_id: equipmentId }, author))
      .rejects.toMatchObject({ status: 403 });
    expect(lookup).not.toHaveBeenCalled();
  });

  it("keeps the original location when editing other report fields", async () => {
    const report = { created_by_user_id: author._id, equipment_id: equipmentId, equipment_location: { center: "Original" }, set: vi.fn(), save: vi.fn() };
    vi.spyOn(WorkReports, "findById").mockResolvedValue(report);
    await workReportRepository.update("report-id", { work_performed: "Revisión" }, author);
    expect(report.set).toHaveBeenCalledExactlyOnceWith({ work_performed: "Revisión" });
  });

  it("fills a legacy report location when editing another field", async () => {
    const report = { created_by_user_id: author._id, equipment_id: equipmentId, set: vi.fn(), save: vi.fn() };
    vi.spyOn(WorkReports, "findById").mockResolvedValue(report);
    vi.spyOn(equipmentRepository, "getById").mockResolvedValue(equipment);
    await workReportRepository.update("report-id", { work_performed: "Revisión" }, author);
    expect(report.set).toHaveBeenCalledWith({ equipment_location: { center: "Acería", installation: "Horno", machine: "Motor", component: "Rotor" } });
    expect(report.save).toHaveBeenCalledOnce();
  });

  it("copies the new location when changing the equipment", async () => {
    const report = { created_by_user_id: author._id, equipment_id: "507f1f77bcf86cd799439013", equipment_location: { center: "Anterior" }, set: vi.fn(), save: vi.fn() };
    vi.spyOn(WorkReports, "findById").mockResolvedValue(report);
    vi.spyOn(equipmentRepository, "getById").mockResolvedValue(equipment);
    await workReportRepository.modify("report-id", { equipment_id: equipmentId }, author);
    expect(report.set).toHaveBeenCalledWith({ equipment_location: { center: "Acería", installation: "Horno", machine: "Motor", component: "Rotor" } });
  });
});
