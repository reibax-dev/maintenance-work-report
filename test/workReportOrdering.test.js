/**
 * @fileoverview Comprueba el orden del listado de partes por fecha de trabajo.
 */

import { afterEach, expect, it, vi } from "vitest";
import { WorkReports } from "../src/models/index.js";
import workReportRepository from "../src/repository/workReport.repository.js";

afterEach(() => vi.restoreAllMocks());

it("lists the newest work dates first, with a stable order for ties", async () => {
    const query = { sort: vi.fn(), populate: vi.fn() };
    query.sort.mockReturnValue(query);
    query.populate.mockReturnValue(query);
    vi.spyOn(WorkReports, "find").mockReturnValue(query);

    await workReportRepository.getAll();

    expect(query.sort).toHaveBeenCalledWith({ work_date: -1, created_at: -1, _id: -1 });
    expect(query.populate).toHaveBeenCalledTimes(2);
});
