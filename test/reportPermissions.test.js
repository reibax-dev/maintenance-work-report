/**
 * @fileoverview Comprueba permisos y autoría al modificar o borrar partes.
 */

import { afterEach, expect, it, vi } from "vitest";
import { isAdmin, isAuthenticated } from "../src/middlewares/auth.middleware.js";
import { isOwnerOrAdmin } from "../src/utils/permissions.js";
import repository from "../src/repository/workReport.repository.js";
import { WorkReports } from "../src/models/index.js";
import userRepository from "../src/repository/user.repository.js";

const owner = { _id: "507f1f77bcf86cd799439011", role: "user", username: "owner" };
const other = { _id: "507f1f77bcf86cd799439012", role: "user" };
const admin = { ...other, role: "admin" };
afterEach(() => vi.restoreAllMocks());

it("requires authentication when the token is missing", () => {
    const next = vi.fn();
    isAuthenticated({ headers: {} }, {}, next);
    expect(next).toHaveBeenCalledWith(expect.objectContaining({ status: 401 }));
});

it.each([[admin, true], [owner, false]])("checks administrative access for %o", (user, allowed) => {
    const next = vi.fn();
    isAdmin({ user }, {}, next);
    if (allowed) expect(next).toHaveBeenCalledWith();
    else expect(next).toHaveBeenCalledWith(expect.objectContaining({ status: 403 }));
});

it("allows the owner and administrators to edit a report", () => {
    expect(isOwnerOrAdmin(owner, owner._id)).toBe(true);
    expect(isOwnerOrAdmin(admin, owner._id)).toBe(true);
    expect(isOwnerOrAdmin(other, owner._id)).toBe(false);
});

it("assigns the authenticated user as the report author", async () => {
    vi.spyOn(userRepository, "getById").mockResolvedValue({ _id: owner._id, username: "current-owner" });
    const create = vi.spyOn(WorkReports, "create").mockResolvedValue({});
    await repository.create({ created_by_user_id: other._id, author_username: "falso", work_performed: "Revisión" }, owner);
    expect(create).toHaveBeenCalledWith({ created_by_user_id: owner._id, author_username: "current-owner", work_performed: "Revisión" });
});

it.each(["update", "modify", "remove"])("rejects %s on another user’s report", async method => {
    const report = { created_by_user_id: owner._id, save: vi.fn(), deleteOne: vi.fn() };
    vi.spyOn(WorkReports, "findById").mockResolvedValue(report);
    const operation = method === "remove" ? repository.remove("id", other) : repository[method]("id", {}, other);
    await expect(operation).rejects.toMatchObject({ status: 403 });
    expect(report.save).not.toHaveBeenCalled();
    expect(report.deleteOne).not.toHaveBeenCalled();
});

it.each([owner, admin])("allows %o to edit and delete while preserving authorship", async user => {
    const report = { created_by_user_id: owner._id, equipment_location: { machine: "Motor" }, set: vi.fn(), save: vi.fn(), deleteOne: vi.fn() };
    vi.spyOn(WorkReports, "findById").mockResolvedValue(report);
    await repository.update("id", { created_by_user_id: other._id, author_username: "falso", work_performed: "Revisión" }, user);
    expect(report.set).toHaveBeenCalledWith({ work_performed: "Revisión" });
    expect(report.save).toHaveBeenCalledOnce();
    await repository.remove("id", user);
    expect(report.deleteOne).toHaveBeenCalledOnce();
});
