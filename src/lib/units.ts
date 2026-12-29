// ----Constants---------------------------
export const FIVE_KM = 5;
export const TEN_KM = 10;
export const HALF_MARATHON_KM = 21.0975;
export const MARATHON_KM = 42.195;
export const KM_PER_MILE = 1.609344;
export type Unit = "km" | "mi";

export const RACES = [
  { label: "5K", km: FIVE_KM },
  { label: "10K", km: TEN_KM },
  { label: "HALF MARATHON", km: HALF_MARATHON_KM },
  { label: "MARATHON", km: MARATHON_KM },
];

// ----Conversion--------------------------
export function convertKmToMile(kilometers: number): number {
  return kilometers / KM_PER_MILE;
}

export function convertMileToKm(miles: number): number {
  return miles * KM_PER_MILE;
}
