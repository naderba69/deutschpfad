import {afterEach, describe, expect, it, vi} from "vitest";

import {callGroq} from "./providers";

afterEach(() => vi.unstubAllGlobals());

describe("LLM provider cancellation", () => {
  it("propagates the request abort signal through the provider fetch", async () => {
    const fetchMock = vi.fn((_input: RequestInfo | URL, init?: RequestInit) =>
      new Promise<Response>((_resolve, reject) => {
        const signal = init?.signal;
        if (!signal) {
          reject(new Error("missing abort signal"));
          return;
        }
        if (signal.aborted) {
          reject(signal.reason);
          return;
        }
        signal.addEventListener("abort", () => reject(signal.reason), {once: true});
      }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const controller = new AbortController();
    const pending = callGroq([{role: "user", content: "test"}], {}, controller.signal);
    const reason = new Error("request deadline");
    controller.abort(reason);

    await expect(pending).rejects.toBe(reason);
    expect(fetchMock).toHaveBeenCalledOnce();
  });
});

describe("F4: رسالة خطأ المزوّد لا تحمل نص الرد", () => {
  const SECRET = "ACCOUNT-SECRET-7731 sk-internal-trace";

  it("خطأ 500 من المزوّد: لا يظهر نص الرد في رسالة الخطأ", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(`upstream says ${SECRET}`.repeat(20), {status: 500})),
    );
    const err = await callGroq([{role: "user", content: "x"}], {}).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(Error);
    expect((err as Error).message).not.toContain(SECRET);
    expect((err as Error).message.length).toBeLessThanOrEqual(200);
  });

  it("خطأ 400 من المزوّد: لا يظهر نص الرد، والرسالة قصيرة", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(SECRET, {status: 400})),
    );
    const err = await callGroq([{role: "user", content: "x"}], {}).catch((e: unknown) => e);
    expect((err as Error).message).not.toContain(SECRET);
    expect((err as Error).message).toContain("400");
  });
});
