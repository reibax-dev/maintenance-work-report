/**
 * @fileoverview Comprueba que el borrado de usuarios conserva el nombre del autor.
 */

import { afterEach, describe, expect, it, vi } from "vitest";
import { User, WorkReports } from "../src/models/index.js";
import userRepository from "../src/repository/user.repository.js";

afterEach(() => vi.restoreAllMocks());

describe("delete user while preserving report authorship", () => {
  it("copies the name into older reports before deleting the account", async () => {
    const user = { _id: "507f1f77bcf86cd799439011", username: "operario", deleteOne: vi.fn() };
    vi.spyOn(User, "findById").mockResolvedValue(user);
    const updateMany = vi.spyOn(WorkReports, "updateMany").mockResolvedValue({ modifiedCount: 2 });
    vi.spyOn(WorkReports, "exists").mockResolvedValue(null);

    await expect(userRepository.remove(user._id)).resolves.toBe(user);
    expect(updateMany).toHaveBeenCalledWith(
      expect.objectContaining({ created_by_user_id: user._id }),
      { $set: { author_username: "operario" } },
    );
    expect(user.deleteOne).toHaveBeenCalledOnce();
    expect(updateMany.mock.invocationCallOrder[0]).toBeLessThan(user.deleteOne.mock.invocationCallOrder[0]);
  });

  it("keeps the account if a report still lacks the author's name", async () => {
    const user = { _id: "507f1f77bcf86cd799439011", username: "operario", deleteOne: vi.fn() };
    vi.spyOn(User, "findById").mockResolvedValue(user);
    vi.spyOn(WorkReports, "updateMany").mockResolvedValue({ modifiedCount: 0 });
    vi.spyOn(WorkReports, "exists").mockResolvedValue({ _id: "report" });

    await expect(userRepository.remove(user._id)).rejects.toMatchObject({ status: 409 });
    expect(user.deleteOne).not.toHaveBeenCalled();
  });
});
