import { describe, expect, it } from "vitest";
import { hoursInWords, isOpen, timeInWords } from "./hours";

const DAY = { opens: "08:00", closes: "00:00" };

describe("if the shop is open", () => {
  it.each([
    ["2026-12-27T05:59:59Z", false], // 07:59:59 in Cairo
    ["2026-12-27T06:00:00Z", true],
    ["2026-12-27T21:59:59Z", true], // 23:59:59 in Cairo
    ["2026-12-27T22:00:00Z", false],
    ["2026-07-10T05:00:00Z", true], // In summer Cairo is an hour further
    ["2026-07-10T21:00:00Z", false],
  ])("goes by the clock of Cairo, wherever the visitor is (%s)", (at, open) => expect(isOpen(DAY, new Date(at))).toBe(open));

  it("works for a shop that closes after midnight", () => {
    const evening = { opens: "18:00", closes: "02:00" };
    expect(["15:00", "16:00", "23:30"].map((time) => isOpen(evening, new Date(`2026-12-27T${time}:00Z`)))).toEqual([false, true, true]);
    expect(isOpen(evening, new Date("2026-12-28T00:00:00Z"))).toBe(false);
  });

  it("is always yes when both times are the same", () => expect(isOpen({ opens: "08:00", closes: "08:00" }, new Date("2026-12-27T01:00:00Z"))).toBe(true));
});

describe("a time in words", () => {
  // The emails of the API say it in the same way (EmailWords.cs)
  it.each([
    ["08:00", "8 AM", "٨ الصبح"], ["08:30", "8:30 AM", "٨:٣٠ الصبح"], ["12:00", "noon", "١٢ الضهر"], ["15:00", "3 PM", "٣ العصر"],
    ["21:00", "9 PM", "٩ بالليل"], ["00:00", "midnight", "نص الليل"], ["01:05", "1:05 AM", "١:٠٥ بالليل"],
  ])("%s is %s", (time, en, ar) => expect([timeInWords(time, "en"), timeInWords(time, "ar")]).toEqual([en, ar]));

  it("tells from when to when", () => {
    expect([hoursInWords(DAY, "en"), hoursInWords(DAY, "ar")]).toEqual(["Open 8 AM to midnight", "مفتوح من ٨ الصبح لنص الليل"]);
    expect(hoursInWords({ opens: "10:00", closes: "22:00" }, "ar")).toBe("مفتوح من ١٠ الصبح لحد ١٠ بالليل");
    expect([hoursInWords({ opens: "08:00", closes: "08:00" }, "en"), hoursInWords({ opens: "08:00", closes: "08:00" }, "ar")]).toEqual(["Open day and night", "مفتوح ليل ونهار"]);
  });
});
