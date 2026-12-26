import { describe, it, expect } from "vitest";
import { evenSplits } from "../src/lib/splits";
import {
  MARATHON_KM,
  HALF_MARATHON_KM,
  TEN_KM,
  KM_PER_MILE,
  convertKmToMile,
} from "../src/lib/units";
import { formatDuration } from "../src/lib/time";

describe("evenSplits", () => {
  it("splits a marathon into 27 miles splits", () => {
    const splits = evenSplits(14400, MARATHON_KM, KM_PER_MILE);
    expect(splits).toHaveLength(27);
  });

  it("last mile split is 0.22 mi (left over)", () => {
    const splits = evenSplits(14400, MARATHON_KM, KM_PER_MILE);
    const last = splits[splits.length - 1];
    expect(convertKmToMile(last.distanceKm)).toBeCloseTo(0.22, 2);
  });

  it("last split ends at the full distance and goal time", () => {
    const splits = evenSplits(14400, MARATHON_KM, KM_PER_MILE);
    const last = splits[splits.length - 1];
    expect(last.cumulativeKm).toBeCloseTo(MARATHON_KM);
    expect(last.cumulativeSec).toBeCloseTo(14400);
  });

  it("first mile is 9:09 at 4:00:00 marathon pace", () => {
    const splits = evenSplits(14400, MARATHON_KM, KM_PER_MILE);
    expect(formatDuration(splits[0].cumulativeSec)).toBe("9:09");
  });

  it("split numbers count from 1 to 27", () => {
    const splits = evenSplits(14400, MARATHON_KM, KM_PER_MILE);
    expect(splits[0].splitNumber).toBe(1);
    expect(splits[splits.length - 1].splitNumber).toBe(27);
  });

  it("10K in km gives exactly 10 splits", () => {
    const splits = evenSplits(3600, TEN_KM, 1);
    expect(splits).toHaveLength(10);
  });

  it("half marathon in km gives 22 splits, last is 0.0975 km", () => {
    const splits = evenSplits(7200, HALF_MARATHON_KM, 1);
    expect(splits).toHaveLength(22);
    const last = splits[splits.length - 1];
    expect(last.distanceKm).toBeCloseTo(0.0975, 4);
  });
});
