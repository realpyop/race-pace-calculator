import { describe, it, expect } from "vitest";
import { parseTime, formatDuration } from "../src/lib/time";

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

// Testing formatDuration
describe("formatDuration", () => {
  it("convert 1680 seconds to 28:00", () => {
    expect(formatDuration(1680)).toBe("28:00");
  });
});

describe("formatDuration", () => {
  it("convert 303 seconds to 5:03", () => {
    expect(formatDuration(303)).toBe("5:03");
  });
});

describe("formatDuration", () => {
  it("convert 59.6 seconds to 1:00", () => {
    expect(formatDuration(59.6)).toBe("1:00");
  });
});
