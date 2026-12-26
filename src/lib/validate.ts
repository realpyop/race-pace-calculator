import { parseTime } from "./time";

export type ValidationResult = { ok: true } | { ok: false; message: string };

export function validateRaceInput(
  hours: number,
  minutes: number,
  seconds: number,
  km: number,
): ValidationResult {
  // RULE 1: any of hours, minutes, seconds is not a whole number, or is negative
  if (
    !Number.isInteger(hours) ||
    !Number.isInteger(minutes) ||
    !Number.isInteger(seconds) ||
    hours < 0 ||
    minutes < 0 ||
    seconds < 0
  ) {
    return { ok: false, message: "Use whole numbers only." };
  }

  // RULE 2: minutes or seconds is 60 or more
  if (minutes > 59 || seconds > 59) {
    return { ok: false, message: "Minutes and seconds must be 0–59." };
  }

  // RULE 3: total time is 0
  const totalTime = parseTime(hours, minutes, seconds);
  if (totalTime === 0) {
    return { ok: false, message: "Enter your race time." };
  }

  // RULE 4: distance is 0 or less
  if (!(km > 0)) {
    return { ok: false, message: "Distance must be greater than 0." };
  }

  // RULE 5: distance is under 1 or over 100
  if (km < 1 || km > 100) {
    return { ok: false, message: "Distance must be between 1 and 100 km." };
  }

  // RULE 6: pace is faster than 150 s/km
  const pace = totalTime / km;
  if (pace < 150) {
    return { ok: false, message: "That's faster than the world record — check your time." };
  }

  return { ok: true };
}
