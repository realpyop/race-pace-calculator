export const RIEGEL_EXPONENT = 1.06;
export function predictTime(knownSec: number, knownKm: number, targetKm: number): number {
  return knownSec * (targetKm / knownKm) ** RIEGEL_EXPONENT;
}
