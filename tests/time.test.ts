import { describe, it, expect } from "vitest";
import { parseTime, formatDuration, formatPace } from "../src/lib/time";

// Testing parseTime
describe("parseTime", () => {
  it("converts 28 minutes to 1680 seconds", () => {
    expect(parseTime(0, 28, 0)).toBe(1680);
  });

  it("convert 4h28m33s to 16113 seconds", () => {
    expect(parseTime(4, 28, 33)).toBe(16113);
  });

  it("0 test", () => {
    expect(parseTime(0, 0, 0)).toBe(0);
  });
});

// Testing formatDuration
describe("formatDuration", () => {
  it("convert 1680 seconds to 28:00", () => {
    expect(formatDuration(1680)).toBe("28:00");
  });

  it("convert 303 seconds to 5:03", () => {
    expect(formatDuration(303)).toBe("5:03");
  });

  it("convert 59.6 seconds to 1:00", () => {
    expect(formatDuration(59.6)).toBe("1:00");
  });

  it("convert 3599 seconds to 59:59", () => {
    expect(formatDuration(3599)).toBe("59:59");
  });

  it("convert 0 seconds to 0:00", () => {
    expect(formatDuration(0)).toBe("0:00");
  });

  it("convert 1680.4 seconds to 28:00", () => {
    expect(formatDuration(1680.4)).toBe("28:00");
  });

  it("convert 1680.6 seconds to 28:01", () => {
    expect(formatDuration(1680.6)).toBe("28:01");
  });

  it("convert 3600 seconds to 1:00:00", () => {
    expect(formatDuration(3600)).toBe("1:00:00");
  });

  it("convert 3903 seconds to 1:05:03", () => {
    expect(formatDuration(3903)).toBe("1:05:03");
  });

  it("convert 16113 seconds to 4:28:33", () => {
    expect(formatDuration(16113)).toBe("4:28:33");
  });

  it("convert parseTime(4, 28, 33) to 4:28:33", () => {
    expect(formatDuration(parseTime(4, 28, 33))).toBe("4:28:33");
  });
});

// test formatPace
describe("formatPace", () => {
  it("convert 336/km to 5:36/km", () => {
    expect(formatPace(336, "km")).toBe("5:36/km");
  });

  it("convert 336/mi to 9:01/mi", () => {
    expect(formatPace(336, "mi")).toBe("9:01/mi");
  });

  it("convert 300/km to 5:00/km", () => {
    expect(formatPace(300, "km")).toBe("5:00/km");
  });

  it("convert 300/mi to 8:03/mi", () => {
    expect(formatPace(300, "mi")).toBe("8:03/mi");
  });
});
