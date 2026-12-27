import { describe, it, expect, vi, beforeEach } from "vitest";
import type { Session } from "@/lib/session/types";

// Mock auth-utils — the wrapper calls requireAdmin
vi.mock("@/lib/auth-utils", () => ({
  requireAdmin: vi.fn(),
}));

import { requireAdmin } from "@/lib/auth-utils";
import { withAdmin } from "@/lib/action-auth";

const mockRequireAdmin = vi.mocked(requireAdmin);

const fakeSession: Session = {
  user: { id: "user-1", email: "test@example.com", name: "Test User", role: "CUSTOMER" },
};

beforeEach(() => {
  vi.clearAllMocks();
});

// --- withAdmin ---
describe("withAdmin", () => {
  it("passes session to the wrapped function when user is admin", async () => {
    const adminSession = {
      ...fakeSession,
      user: { ...fakeSession.user, role: "ADMIN" },
    } as Session;
    mockRequireAdmin.mockResolvedValue(adminSession);

    const inner = vi.fn().mockResolvedValue("done");
    const action = withAdmin(inner);

    const result = await action();
    expect(inner).toHaveBeenCalledWith(adminSession);
    expect(result).toBe("done");
  });

  it("propagates redirect when user is not admin", async () => {
    mockRequireAdmin.mockRejectedValue(new Error("NEXT_REDIRECT"));
    const inner = vi.fn();
    const action = withAdmin(inner);

    await expect(action()).rejects.toThrow("NEXT_REDIRECT");
    expect(inner).not.toHaveBeenCalled();
  });
});
