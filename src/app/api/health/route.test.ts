import {describe, it, expect} from "vitest";
import {GET} from "./route";

describe("GET /api/health", () => {
  it("يعيد ok: true بحالة 200", async () => {
    const res = GET();
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ok: true});
  });
});
