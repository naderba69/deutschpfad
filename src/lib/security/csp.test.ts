import {describe, expect, it} from "vitest";
import {buildContentSecurityPolicy, createNonce} from "./csp";

const NONCE = "abc123==";

function directive(csp: string, name: string): string {
  return csp.split(";").map((d) => d.trim()).find((d) => d.startsWith(`${name} `)) ?? "";
}

describe("buildContentSecurityPolicy", () => {
  it("الإنتاج: script-src بالـ nonce و strict-dynamic دون 'unsafe-inline' ولا 'unsafe-eval'", () => {
    const csp = buildContentSecurityPolicy({nonce: NONCE, isDev: false});
    const script = directive(csp, "script-src");
    expect(script).toContain(`'nonce-${NONCE}'`);
    expect(script).toContain("'strict-dynamic'");
    expect(script).not.toContain("'unsafe-inline'");
    expect(script).not.toContain("'unsafe-eval'");
  });

  it("التطوير فقط يضيف 'unsafe-eval' (مطلوب لـ React Refresh) ويبقى دون 'unsafe-inline'", () => {
    const script = directive(buildContentSecurityPolicy({nonce: NONCE, isDev: true}), "script-src");
    expect(script).toContain("'unsafe-eval'");
    expect(script).not.toContain("'unsafe-inline'");
  });

  it("لا يحتوي السياسة كلها 'unsafe-inline' إلا في الأنماط", () => {
    const csp = buildContentSecurityPolicy({nonce: NONCE, isDev: false});
    const withInline = csp.split(";").map((d) => d.trim()).filter((d) => d.includes("'unsafe-inline'"));
    expect(withInline).toEqual(["style-src 'self' 'unsafe-inline'"]);
  });

  it("يسمح بتشغيل الصوت من blob: (تسجيل المتعلم والصوت المولَّد)", () => {
    expect(directive(buildContentSecurityPolicy({nonce: NONCE, isDev: false}), "media-src")).toBe(
      "media-src 'self' blob:",
    );
  });

  it("يحدد worker-src صراحة لتسجيل /sw.js", () => {
    expect(directive(buildContentSecurityPolicy({nonce: NONCE, isDev: false}), "worker-src")).toBe(
      "worker-src 'self'",
    );
  });

  it("يحافظ على القيود القائمة: frame-ancestors و base-uri و form-action", () => {
    const csp = buildContentSecurityPolicy({nonce: NONCE, isDev: false});
    expect(csp).toContain("frame-ancestors 'self'");
    expect(csp).toContain("base-uri 'self'");
    expect(csp).toContain("form-action 'self'");
  });

  it("connect-src يبقي المزودين المسموح بهم فقط", () => {
    const connect = directive(buildContentSecurityPolicy({nonce: NONCE, isDev: false}), "connect-src");
    expect(connect).toContain("https://generativelanguage.googleapis.com");
    expect(connect).toContain("https://api.groq.com");
    expect(connect).toContain("https://openrouter.ai");
    expect(connect).not.toContain("ws:");
  });
});

describe("createNonce", () => {
  it("يولّد قيمة مختلفة في كل طلب وبصيغة base64", () => {
    const a = createNonce();
    const b = createNonce();
    expect(a).not.toBe(b);
    expect(a).toMatch(/^[A-Za-z0-9+/]+=*$/);
  });
});
