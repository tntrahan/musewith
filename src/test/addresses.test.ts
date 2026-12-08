// The address lock (src/render/address-lock.ts): saved element styles keep their element.
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { addressRenames, libraryAddresses, lockProblems, type AddressLock } from "../render/address-lock";

const lock = JSON.parse(fs.readFileSync("library/addresses.lock.json", "utf8")) as AddressLock;

describe("address lock", () => {
  it("every locked address still exists with the same fingerprint, or is renamed", () => {
    expect(lockProblems(lock, libraryAddresses("library"), addressRenames("library"))).toEqual([]);
  });

  it("every address in the library is locked (run npx tsx scripts/address-lock.ts --write)", () => {
    const now = libraryAddresses("library");
    expect(Object.keys(now).filter((a) => !(a in lock))).toEqual([]);
  });

  it("catches a shifted element, a lost one, and accepts a rename", () => {
    const old: AddressLock = { "b@0": "div.box", "b@0.0": "span.name", "b@0.1": "em" };
    // A new element before the name shifts it.
    const shifted: AddressLock = { "b@0": "div.box", "b@0.0": "img", "b@0.1": "span.name", "b@0.2": "em" };
    expect(lockProblems(old, shifted, {})).toHaveLength(2);
    expect(lockProblems(old, { "b@0": "div.box" }, {})).toHaveLength(2);
    expect(lockProblems(old, shifted, { "b@0.0": "b@0.1", "b@0.1": "b@0.2" })).toEqual([]);
    // A rename to an element of another kind is still a problem.
    expect(lockProblems(old, shifted, { "b@0.0": "b@0.2", "b@0.1": "b@0.1" })).toHaveLength(2);
  });
});
