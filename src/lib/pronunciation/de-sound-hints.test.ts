import {describe, expect, it} from "vitest";
import {getGermanSoundHints, type GermanSoundKey} from "./de-sound-hints";

const keys = (text: string): GermanSoundKey[] => getGermanSoundHints(text).map((h) => h.sound);
/** للمقارنة على ch فقط؛ كلمات مثل Küche تحوي ü أيضاً وهذا مقصود */
const chKeys = (text: string) => keys(text).filter((k) => k === "ich" || k === "ach");

describe("ch: ach-Laut بعد a/o/u/au (Duden)", () => {
  it.each(["Buch", "Nacht", "Koch", "Bauch", "auch", "Tochter", "Woche", "Sprache"])(
    "%s → ach",
    (w) => expect(chKeys(w)).toEqual(["ach"]),
  );
});

describe("ch: ich-Laut بعد الصوائت الأمامية والصوامت l/n/r (Duden)", () => {
  it.each(["ich", "Milch", "Bücher", "Küche", "euch", "Teich", "Löcher", "manchmal", "durch", "Kirche", "Rechnung"])(
    "%s → ich",
    (w) => expect(chKeys(w)).toEqual(["ich"]),
  );
});

describe("ch: مركّب Buch + st (Buchstabe)", () => {
  it.each(["Buchstabe", "Buchstaben", "buchstabieren"])("%s → ach (ch+st مركّبة لا [ks])", (w) => {
    expect(chKeys(w)).toEqual(["ach"]);
  });
  it("chs في كلمات أخرى تبقى مستثناة (Wachs، Lachs)", () => {
    expect(chKeys("Wachs Lachs")).toEqual([]);
  });
});

describe("ch: لاحقة -chen", () => {
  it("Mädchen بعد صائت أمامي → ich", () => {
    expect(keys("Mädchen")).toEqual(["ich"]);
  });
  it.each(["rauchen", "machen", "Kuchen"])("%s بعد صائت خلفي تُتخطّى (ملتبسة: ach أو ich)", (w) => {
    expect(chKeys(w)).toEqual([]);
  });
});

describe("استثناءات لا تُعطى توجيهاً", () => {
  it.each(["Chef", "Chemie", "Chor", "Charakter"])("ch في أول الكلمة: %s", (w) => {
    expect(keys(w)).toEqual([]);
  });
  it.each(["Fuchs", "wächst"])("chs: %s", (w) => {
    expect(keys(w)).toEqual([]);
  });
  it("sch ليس ch", () => {
    expect(keys("schön")).toEqual(["ö"]);
    expect(keys("Schule")).toEqual([]);
  });
  it("Euro يُتخطّى ولا يُعطى eu", () => {
    expect(keys("Euro")).toEqual([]);
  });
});

describe("الأصوات المتمركزة (ü ö eu ei)", () => {
  it("ü", () => expect(keys("Tür")).toEqual(["ü"]));
  it("ö", () => expect(keys("hören")).toEqual(["ö"]));
  it("eu وäu", () => {
    expect(keys("neu")).toEqual(["eu"]);
    expect(keys("Bäume")).toEqual(["eu"]);
    expect(keys("träumen")).toEqual(["eu"]);
  });
  it("ei", () => expect(keys("Zeit")).toEqual(["ei"]));
});

describe("العبارات والتكرار", () => {
  it("يُعيد كل صوت مرة واحدة مرتبةً", () => {
    expect(keys("Die Tür ist schön, ich lerne neu und Milch, Buch")).toEqual([
      "ü",
      "ö",
      "eu",
      "ich",
      "ach",
    ]);
  });
  it("كلمة بلا أصوات صعبة لا تُعطي شيئاً", () => {
    expect(keys("Haus Tisch Auto")).toEqual([]);
  });
  it("كل توجيه يحمل رمزاً صوتياً ووصفاً عربياً", () => {
    for (const h of getGermanSoundHints("Buch Milch Tür neu Zeit schön")) {
      expect(h.ipa.length).toBeGreaterThan(0);
      expect(h.ar).toMatch(/[\u0600-\u06FF]/);
    }
  });
});

describe("-ig في آخر الكلمة → [ç] (ich-Laut)", () => {
  it.each(["König", "billig", "wenig", "Käfig"])("%s → ich (ö/ä تُحسب في مكانها)", (w) => {
    expect(chKeys(w)).toEqual(["ich"]);
  });
  it.each(["wenige", "Igel", "ignorieren", "Ige"])("%s: ليست -ig نهائية فلا تُعطى", (w) => {
    expect(keys(w)).toEqual([]);
  });
});

describe("مراجعة Duden: استثناءات eu وBahnsteig", () => {
  it.each(["Museum", "Museen", "Friseur", "Friseurin", "Ingenieur", "Ingenieurin"])(
    "%s: eu طويلة وليست مزدوجة فلا تُعطى eu",
    (w) => expect(keys(w)).not.toContain("eu"),
  );
  it.each(["Verkäuferin", "Deutsch", "heute"])("%s: eu/äu مزدوجة تُعطى", (w) => {
    expect(keys(w)).toEqual(["eu"]);
  });
  it("Bahnsteig: -steig تُنطق [k] فلا تُعطى ich", () => {
    expect(keys("Bahnsteig")).toEqual(["ei"]);
  });
  it("-ig المجاورة لـ-steig لا تؤثر على -ig العادية", () => {
    expect(chKeys("richtig")).toEqual(["ich"]);
  });
});
