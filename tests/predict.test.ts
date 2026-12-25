import { describe, it, expect } from "vitest";
import { HALF_MARATHON_KM, MARATHON_KM, FIVE_KM, TEN_KM } from "../src/lib/units";
import { formatDuration } from "../src/lib/time";
import { predictTime } from "../src/lib/predict";

// Initial test
describe("predictTime", () => {
  it("predict 5K 1680s to 10K 58:23", () => {
    expect(formatDuration(predictTime(1680, FIVE_KM, TEN_KM))).toBe("58:23");
  });

  it("predict 5K 1680s to HALF_MARATHON_KM 2:08:48", () => {
    expect(formatDuration(predictTime(1680, FIVE_KM, HALF_MARATHON_KM))).toBe("2:08:48");
  });

  it("predict 5K 1680s to MARATHON_KM 4:28:33", () => {
    expect(formatDuration(predictTime(1680, FIVE_KM, MARATHON_KM))).toBe("4:28:33");
  });

  //   Same distance should return the same time
  it("predict 5K 1680s to 5K 1680s", () => {
    expect(predictTime(1680, FIVE_KM, FIVE_KM)).toBe(1680);
  });

  // Shorter time for shorter race
  it("predict 10K 3600s to 5K <1800s", () => {
    expect(predictTime(3600, TEN_KM, FIVE_KM)).toBeLessThan(1800);
  });
});
