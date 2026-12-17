import {describe, it, expect, vi} from "vitest";

const hit = vi.fn();
vi.mock("@/lib/llm/server/rate-limit", () => ({
  llmLimiter: {hit: (...args: unknown[]) => hit(...args)},
  clientIp: () => "1.2.3.4",
}));
vi.mock("@/lib/llm/server/config", () => ({
  configuredProviders: () => [],
  serverModeEnabled: () => false,
  TRUST_PROXY: false,
}));
vi.mock("@/lib/llm/server/counter", () => ({
  getServerLimit: () => 50,
  getSharedServerUsage: async () => 0,
}));

import {GET} from "./route";

describe("GET /api/llm/status — حد المعدل", () => {
  it("يرفض بـ 429 عند تجاوز الحد دون قراءة العداد", async () => {
    hit.mockReturnValueOnce({allowed: false, retryAfterMs: 4000});
    const res = await GET(new Request("http://x/api/llm/status"));
    expect(res.status).toBe(429);
    expect(res.headers.get("Retry-After")).toBe("4");
  });
  it("يمرّ عند السماح", async () => {
    hit.mockReturnValueOnce({allowed: true, retryAfterMs: 0});
    const res = await GET(new Request("http://x/api/llm/status"));
    expect(res.status).toBe(200);
  });
});
