import { describe, it, expect } from "vitest";
import { trainingZones } from "../src/lib/zones";
import { formatPace } from "../src/lib/time";

describe("trainingZones", () => {
  it("returns 3 zones", () => {
    expect(trainingZones(1680)).toHaveLength(3);
  });

  it("returns 3 correct names", () => {
    expect(trainingZones(1680).map((x) => x.name)).toEqual(["Interval", "Tempo", "Easy"]);
  });

  it("Interval is 8:34–8:45/mi for a 28:00 5K", () => {
    const zones = trainingZones(1680);
    expect(formatPace(zones[0].fastSecPerKm, "mi")).toBe("8:34/mi");
    expect(formatPace(zones[0].slowSecPerKm, "mi")).toBe("8:45/mi");
  });

  it("Tempo is 9:22-9:39/mi for a 28:00 5K", () => {
    const zones = trainingZones(1680);
    expect(formatPace(zones[1].fastSecPerKm, "mi")).toBe("9:22/mi");
    expect(formatPace(zones[1].slowSecPerKm, "mi")).toBe("9:39/mi");
  });

  it("Easy is 11:16-11:59/mi for a 28:00 5K", () => {
    const zones = trainingZones(1680);
    expect(formatPace(zones[2].fastSecPerKm, "mi")).toBe("11:16/mi");
    expect(formatPace(zones[2].slowSecPerKm, "mi")).toBe("11:59/mi");
  });
});
