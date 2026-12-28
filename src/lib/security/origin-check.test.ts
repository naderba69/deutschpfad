import {describe, expect, it} from "vitest";

import {isTrustedOrigin} from "./origin-check";

function req(headers: Record<string, string>): Request {
  return new Request("https://deutschpfad.example/api/llm", {method: "POST", headers});
}

describe("فحص Origin لواجهات API (A2)", () => {
  it("بلا Origin (عميل ليس متصفحاً) يُقبل", () => {
    expect(isTrustedOrigin(req({host: "deutschpfad.example"}))).toBe(true);
  });

  it("Origin يطابق Host يُقبل", () => {
    expect(isTrustedOrigin(req({host: "deutschpfad.example", origin: "https://deutschpfad.example"}))).toBe(true);
  });

  it("خلف وكيل: X-Forwarded-Host يُعتمد", () => {
    expect(
      isTrustedOrigin(
        req({host: "internal.local", "x-forwarded-host": "deutschpfad.example", origin: "https://deutschpfad.example"}),
      ),
    ).toBe(true);
  });

  it("Origin خارجي يُرفض", () => {
    expect(isTrustedOrigin(req({host: "deutschpfad.example", origin: "https://evil.example"}))).toBe(false);
  });

  it("Origin «null» يُرفض", () => {
    expect(isTrustedOrigin(req({host: "deutschpfad.example", origin: "null"}))).toBe(false);
  });

  it("المنفذ جزء من الأصل: نفس الاسم بمنفذ مختلف يُرفض", () => {
    expect(isTrustedOrigin(req({host: "deutschpfad.example", origin: "https://deutschpfad.example:8443"}))).toBe(false);
  });

  it("العنوان المعلن يُقبل حتى إن اختلف Host", () => {
    expect(
      isTrustedOrigin(
        req({host: "preview.internal", origin: "https://deutschpfad.example"}),
        "https://deutschpfad.example",
      ),
    ).toBe(true);
  });

  it("بروتوكول غير http(s) يُرفض", () => {
    expect(isTrustedOrigin(req({host: "deutschpfad.example", origin: "file://deutschpfad.example"}))).toBe(false);
  });
});
