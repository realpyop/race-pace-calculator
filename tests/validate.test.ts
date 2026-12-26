import { describe, it, expect } from "vitest";
import { validateRaceInput } from "../src/lib/validate";

describe("validateRaceInput", () => {
  it("accepts a 28:00 5K", () => {
    const result = validateRaceInput(0, 28, 0, 5);
    expect(result).toEqual({ ok: true });
  });

  it("rejects decimal minutes", () => {
    const result = validateRaceInput(0, 28.5, 0, 5);
    expect(result).toEqual({
      ok: false,
      message: "Use whole numbers only.",
    });
  });

  it("negative number for times", () => {
    const result = validateRaceInput(0, -1, 0, 5);
    expect(result).toEqual({
      ok: false,
      message: "Use whole numbers only.",
    });
  });

  it("Nonnumeric number for times", () => {
    const result = validateRaceInput(0, NaN, 0, 5);
    expect(result).toEqual({
      ok: false,
      message: "Use whole numbers only.",
    });
  });

  it("Minute 60 for times", () => {
    const result = validateRaceInput(0, 60, 0, 5);
    expect(result).toEqual({
      ok: false,
      message: "Minutes and seconds must be 0–59.",
    });
  });

  it("Second 60 for times", () => {
    const result = validateRaceInput(0, 0, 60, 5);
    expect(result).toEqual({
      ok: false,
      message: "Minutes and seconds must be 0–59.",
    });
  });

  it("Zero time", () => {
    const result = validateRaceInput(0, 0, 0, 5);
    expect(result).toEqual({
      ok: false,
      message: "Enter your race time.",
    });
  });

  it("Zero distance", () => {
    const result = validateRaceInput(0, 28, 0, 0);
    expect(result).toEqual({
      ok: false,
      message: "Distance must be greater than 0.",
    });
  });

  it("rejects a distance under 1 km", () => {
    const result = validateRaceInput(0, 28, 0, 0.5);
    expect(result).toEqual({
      ok: false,
      message: "Distance must be between 1 and 100 km.",
    });
  });

  it("101KM distance", () => {
    const result = validateRaceInput(0, 28, 0, 101);
    expect(result).toEqual({
      ok: false,
      message: "Distance must be between 1 and 100 km.",
    });
  });

  it("TOO FAST, rejects a pace faster than 2:30/km", () => {
    const result = validateRaceInput(0, 10, 0, 5);
    expect(result).toEqual({
      ok: false,
      message: "That's faster than the world record — check your time.",
    });
  });

  it("EDGE CASE: accepts 59 minutes 59 seconds", () => {
    const result = validateRaceInput(0, 59, 59, 5);
    expect(result).toEqual({ ok: true });
  });
});
