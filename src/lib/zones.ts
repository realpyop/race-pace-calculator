import { FIVE_KM } from "./units";

// 1. the SHAPE: how result look
export type Zone = {
  name: string;
  fastSecPerKm: number;
  slowSecPerKm: number;
};

// 2. The DATA: one row per zone, holding multipliers
export const ZONE_MULTIPLIERS = [
  { name: "Interval", fastMult: 0.95, slowMult: 0.97 },
  { name: "Tempo", fastMult: 1.04, slowMult: 1.07 },
  { name: "Easy", fastMult: 1.25, slowMult: 1.33 },
];

// 3. The FUNCTION: turn each data row into a result
export function trainingZones(fiveKSec: number): Zone[] {
  const fiveKPace = fiveKSec / FIVE_KM;
  return ZONE_MULTIPLIERS.map((x) => ({
    name: x.name,
    fastSecPerKm: fiveKPace * x.fastMult,
    slowSecPerKm: fiveKPace * x.slowMult,
  }));
}
