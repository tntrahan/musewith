// Matching the skin's field spots to the buyer's own fields by name (src/preview/fields.ts).
import { describe, expect, it } from "vitest";
import { matchFields, shortLabel } from "../preview/fields";

const roles = {
  writerAlias: { label: "Writer's alias: the OOC account name of the person writing this character." },
  age: { label: "Age" },
  pronouns: { label: "Pronouns" },
  faceClaim: { label: "Face claim" },
  tracker: { label: "Thread tracker link (full web address)" },
  about: { label: "About (long text)" },
};

describe("field matching", () => {
  it("shortens labels to their name", () => {
    expect(shortLabel(roles.writerAlias.label)).toBe("Writer's alias");
    expect(shortLabel(roles.tracker.label)).toBe("Thread tracker link");
  });

  it("matches by name, each field once, and leaves the rest unmapped", () => {
    const got = matchFields(roles, [
      { id: 3, name: "AGE" },
      { id: 4, name: "Pronouns" },
      { id: 7, name: "Alias" },
      { id: 8, name: "Tracker" },
      { id: 9, name: "Hair color" },
      { id: 10, name: "Face claim / model" },
    ]);
    expect(got).toEqual({ age: 3, pronouns: 4, writerAlias: 7, tracker: 8, faceClaim: 10 });
  });

  it("keeps picks the buyer already made", () => {
    expect(matchFields(roles, [{ id: 3, name: "Age" }], { age: 12 })).toEqual({ age: 12 });
  });

  it("finds nothing in names that share no words", () => {
    expect(matchFields(roles, [{ id: 1, name: "Hair" }, { id: 2, name: "" }])).toEqual({});
  });
});
