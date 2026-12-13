import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { photos } from "@/lib/photos";

describe("Images on external hosts", () => {
  for (const [name, url] of Object.entries(photos)) {
    it(`${name} ships as a real JPEG in public/images`, () => {
      expect(url.startsWith("/images/")).toBe(true);
      const bytes = readFileSync(resolve("public", url.slice(1)));
      expect([...bytes.subarray(0, 3)]).toEqual([0xff, 0xd8, 0xff]);
    });
  }

  it("ships the shared logo as a real PNG", () => {
    const bytes = readFileSync(resolve("public/images/unity-logo.png"));
    expect([...bytes.subarray(0, 8)]).toEqual([137, 80, 78, 71, 13, 10, 26, 10]);
  });
});