import {describe, expect, it} from "vitest";

import {POST} from "./route";

describe("POST /api/speech/asr: فحص Origin (A2)", () => {
  it("Origin خارجي يُرفض بـ403 قبل أي معالجة", async () => {
    const res = await POST(
      new Request("https://deutschpfad.example/api/speech/asr", {
        method: "POST",
        headers: {host: "deutschpfad.example", origin: "https://evil.example"},
        body: new FormData(),
      }),
    );
    expect(res.status).toBe(403);
    expect(await res.json()).toEqual({ok: false, error: "origin"});
  });
});
