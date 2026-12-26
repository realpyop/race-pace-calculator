export type Split = {
  splitNumber: number;
  distanceKm: number;
  cumulativeKm: number;
  cumulativeSec: number;
};

export function evenSplits(goalSec: number, goalKm: number, splitKm: number): Split[] {
  //   Even pacing: same seconds per km the whole race
  const pace = goalSec / goalKm;
  //   How many whole split lengths fit into the race? (distace / split length)
  const fullSplits = Math.floor(goalKm / splitKm);
  //   Distance left after the full splits(distance - distance coverd)
  const leftOver = goalKm - fullSplits * splitKm;

  const splits: Split[] = [];
  for (let i = 1; i <= fullSplits; i++) {
    const cumulativeKm = i * splitKm;
    splits.push({
      splitNumber: i,
      distanceKm: splitKm,
      cumulativeKm: cumulativeKm,
      cumulativeSec: cumulativeKm * pace,
    });
  }

  //   A short last split, only if leftover is real
  if (leftOver > 1e-9) {
    splits.push({
      splitNumber: fullSplits + 1,
      distanceKm: leftOver,
      cumulativeKm: goalKm,
      cumulativeSec: goalKm * pace,
    });
  }

  return splits;
}
