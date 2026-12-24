import { describe, it, expect } from "vitest";
import { parseTime } from "../src/lib/time";

describe("parseTime", () => {
  it("converts 28 minutes to 1680 seconds", () => {
    expect(parseTime(0, 28, 0)).toBe(1680);
  });
});

describe("parseTime", () => {
  it("convert 4h28m33s to 16113 seconds", () => {
    expect(parseTime(4, 28, 33)).toBe(16113);
  });
});

describe("parseTime", () => {
  it("0 test", () => {
    expect(parseTime(0, 0, 0)).toBe(0);
  });
});
