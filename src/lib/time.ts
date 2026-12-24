import { KM_PER_MILE } from "./units";
import type { Unit } from "./units";

export function parseTime(hours: number, minutes: number, seconds: number): number {
  return hours * 3600 + minutes * 60 + seconds;
}

export function formatDuration(totalSeconds: number): string {
  const rounded = Math.round(totalSeconds);
  const hours = Math.floor(rounded / 3600);
  const leftover = rounded % 3600;
  const minutes = Math.floor(leftover / 60);
  const seconds = rounded % 60;

  // Padding "0"
  const paddedSeconds = String(seconds).padStart(2, "0");
  const paddedMinutes = String(minutes).padStart(2, "0");

  if (hours > 0) {
    return `${hours}:${paddedMinutes}:${paddedSeconds}`;
  } else {
    return `${minutes}:${paddedSeconds}`;
  }
}

export function formatPace(secondsPerKm: number, unit: Unit): string {
  const secondsPerUnit = unit === "mi" ? secondsPerKm * KM_PER_MILE : secondsPerKm;
  return `${formatDuration(secondsPerUnit)}/${unit}`;
}
