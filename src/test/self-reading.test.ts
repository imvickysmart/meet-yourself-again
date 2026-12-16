import { describe, expect, it } from "vitest";
import {
  allCards,
  cards,
  extraCards,
  initialJourney,
  journeySchema,
  rankExtras,
  shareText,
  validateBirth,
  type Feedback,
} from "../lib/self-reading";

describe("Self. reading rules", () => {
  it("provides exactly five distinct cards per chapter", () => {
    expect(cards).toHaveLength(40);
    for (let topic = 0; topic < 8; topic++)
      expect(cards.filter((c) => c.topic === topic)).toHaveLength(5);
    expect(new Set(allCards.map((c) => c.title)).size).toBe(allCards.length);
    expect(new Set(allCards.map((c) => c.body)).size).toBe(allCards.length);
  });
  it("keeps every visible card body between 15 and 25 words", () => {
    for (const card of allCards) {
      const words = card.body.trim().split(/\s+/);
      expect(words.length, card.title).toBeGreaterThanOrEqual(15);
      expect(words.length, card.title).toBeLessThanOrEqual(25);
    }
  });
  it("ranks exactly ten distinct extras with explicit interest taking priority", () => {
    const feedback: Record<string, Feedback> = {};
    for (const c of cards) feedback[c.id] = c.topic === 0 ? "yes" : "no";
    const ranked = rankExtras(feedback, [7]);
    expect(ranked).toHaveLength(10);
    expect(new Set(ranked.map((c) => c.id)).size).toBe(10);
    expect(ranked[0]?.topic).toBe(7);
    expect(ranked[1]?.topic).toBe(7);
  });
  it("uses resonance independently of topic-interest choices", () => {
    const feedback: Record<string, Feedback> = {};
    for (const c of cards) feedback[c.id] = c.topic === 6 ? "yes" : "no";
    expect(rankExtras(feedback, [])[0]?.topic).toBe(6);
    expect(rankExtras({}, [])[0]?.topic).toBe(0);
  });
  it("retains gentle challenges rather than only flattering extras", () => {
    for (let topic = 0; topic < 8; topic++) {
      const ranked = rankExtras({}, [topic]);
      expect(ranked.some((c) => c.kind === "challenge")).toBe(true);
      expect(
        ranked
          .filter((c) => c.topic === topic)
          .map((c) => c.kind)
          .sort(),
      ).toEqual(["challenge", "reflection"]);
    }
  });
  it("makes session-only persistence the default", () =>
    expect(initialJourney.consent).toBe(false));
  it("allows an unknown birth time but still requires birthplace and date", () => {
    const details = { dob: "1995-06-12", time: "", unknown: true, place: "Chennai, India" };
    expect(validateBirth(details)).toBe("");
    expect(validateBirth({ ...details, unknown: false })).toContain("birth time");
    expect(validateBirth({ ...details, place: "" })).toContain("birthplace");
  });
  it("rejects invalid, impossible and future birth dates", () => {
    const details = { dob: "2025-02-30", time: "13:05", unknown: false, place: "London, UK" };
    expect(validateBirth(details, new Date("2026-12-16"))).toContain("valid birth date");
    expect(validateBirth({ ...details, dob: "2030-01-01" }, new Date("2026-12-16"))).toContain(
      "valid birth date",
    );
    expect(validateBirth({ ...details, dob: "1990-01-01", time: "25:00" })).toContain("birth time");
  });
  it("shares only an illustrative card without any birth-data fields", () => {
    const card = extraCards[0];
    if (!card) throw new Error("Missing extra card");
    const text = shareText(card);
    expect(text).toContain("Illustrative demo");
    expect(text).toContain(card.body);
    expect(text).not.toContain("birthplace");
    expect(text).not.toContain("date of birth");
    expect(text).not.toContain("1995");
  });
  it("validates persisted progress before restoration", () => {
    expect(journeySchema.safeParse(initialJourney).success).toBe(true);
    const legacy = { ...initialJourney } as Record<string, unknown>;
    delete legacy["tutorialSeen"];
    expect(journeySchema.parse(legacy).tutorialSeen).toBe(false);
    expect(
      journeySchema.safeParse({ ...initialJourney, index: 400, feedback: { bad: "invalid" } })
        .success,
    ).toBe(false);
    expect(
      journeySchema.safeParse({ ...initialJourney, phase: "extras", extraIds: [] }).success,
    ).toBe(false);
    expect(
      journeySchema.safeParse({ ...initialJourney, bookmarks: ["invented-card"] }).success,
    ).toBe(false);
  });
});
